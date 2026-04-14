import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAutomationExecutionDTO, UpdateStatusExecutionDTO } from './dtos/automation-execution.dto';
import { ExecutionStatus } from '@prisma/client';
import { AutomationQueueService } from 'src/automation-queue/automation-queue.service';

@Injectable()
export class AutomationExecutionService {
	constructor(
		private readonly primasService: PrismaService,
		private readonly automationQueueService: AutomationQueueService,
	) {}

	async create(userId: string, data: CreateAutomationExecutionDTO) {
		const automation = await this.primasService.automation.findUnique({
			where: { id: data.automationId },
			include: { fields: { where: { active: true } } },
		});

		if (!automation) {
			throw new BadRequestException('Automation not found');
		}

		if (automation.fields.length === 0 && data.fields.length > 0) {
			throw new BadRequestException('No fields required.');
		}

		let command = automation.baseCommand;

		const inputFieldsMap = new Map(data.fields.map((field) => [field.fieldId, field.value]));

		for (const field of automation.fields) {
			const value = inputFieldsMap.get(field.id);

			const isMissing = value === undefined || value === null || value === '';

			if (!field.isNullable && isMissing) {
				throw new BadRequestException(`Field ${field.name} is required`);
			}

			if (isMissing) continue;

			let parsedValue: any;

			switch (field.fieldType) {
				case 'NUMBER':
					parsedValue = Number(value);
					if (isNaN(parsedValue)) {
						throw new BadRequestException(`Field ${field.name} must be a number`);
					}

					if (field.minValue && parsedValue < field.minValue) {
						throw new BadRequestException(`Field ${field.name} below minimum`);
					}

					if (field.maxValue && parsedValue > field.maxValue) {
						throw new BadRequestException(`Field ${field.name} above maximum`);
					}
					break;

				case 'STRING':
					parsedValue = value.toString();
					if (field.regexPattern && !new RegExp(field.regexPattern).test(parsedValue)) {
						throw new BadRequestException(`Field ${field.name} is invalid`);
					}
					break;

				case 'BOOL':
					if (value === 'true') parsedValue = true;
					else if (value === 'false') parsedValue = false;
					else if (typeof value === 'boolean') parsedValue = value;
					else {
						throw new BadRequestException(`Field ${field.name} must be a boolean`);
					}
					break;
			}

			command += ` -v ${field.name}=${parsedValue}`;
		}

		let automationExecution = await this.primasService.automationExecution.create({
			data: {
				automationId: automation.id,
				fullCommand: command,
				userId: userId,
				status: ExecutionStatus.PENDING,
			},
		});

		const sendToQueue = await this.automationQueueService.sendToQueue({
			id: automationExecution.id,
			command,
			automation_name: automation.name,
		});

		if (!sendToQueue) {
			automationExecution = await this.primasService.automationExecution.update({
				where: { id: automationExecution.id },
				data: { status: ExecutionStatus.NOTSEND },
			});
		}

		return automationExecution;
	}

	async updateStatus(automationExecutionId: string, data: UpdateStatusExecutionDTO) {
		return await this.primasService.automationExecution.update({
			where: { id: automationExecutionId },
			data: { status: data.status, logFilePath: data.logFilePath, durationTime: data.durationTime },
		});
	}

	async getAll() {
		return await this.primasService.automationExecution.findMany();
	}

	async getAllMine(userId: string) {
		return await this.primasService.automationExecution.findMany({ where: { userId } });
	}

	async checkStatus(automationExecutionId: string) {
		return await this.primasService.automationExecution.findUnique({
			select: { id: true, status: true },
			where: { id: automationExecutionId },
		});
	}

	async getById(automationExecutionId: string) {
		return await this.primasService.automationExecution.findUnique({ where: { id: automationExecutionId } });
	}
}
