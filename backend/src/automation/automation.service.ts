import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAutomationDTO, EditAutomationDTO, UserAutomationDTO } from './dtos/automation.dto';
import { Roles } from '@prisma/client';

@Injectable()
export class AutomationService {
	constructor(private readonly prismaService: PrismaService) {}

	async create(userId: string, data: CreateAutomationDTO) {
		const automation = await this.prismaService.automation.create({ data: { ...data, userId } });

		return {
			id: automation.id,
			name: automation.name,
			baseCommand: automation.baseCommand,
		};
	}

	async getById(id: string) {
		return await this.prismaService.automation.findUnique({
			where: { id },
			include: { fields: { where: { active: true } } },
		});
	}

	async getAll() {
		return await this.prismaService.automation.findMany({ include: { fields: { where: { active: true } } } });
	}

	async getAllMine(userId: string) {
		return await this.prismaService.automation.findMany({
			where: { userId },
			include: { fields: { where: { active: true } } },
		});
	}

	async edit(user: UserAutomationDTO, automationId: string, data: EditAutomationDTO) {
		const automation = await this.prismaService.automation.findUnique({ where: { id: automationId } });

		if (user.role != Roles.ADMIN && user.sub != automation?.userId) {
			throw new ForbiddenException('You do not have permission to make this change.');
		}

		return await this.prismaService.automation.update({ where: { id: automationId }, data: { ...data } });
	}
}
