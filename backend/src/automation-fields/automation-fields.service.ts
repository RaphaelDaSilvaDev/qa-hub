import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAutomationFieldDTO, EditAutomationFieldDTO } from './dtos/automaion-fields.dto';
import { JwtPayload } from 'src/utils/types';
import { Roles } from '@prisma/client';

@Injectable()
export class AutomationFieldsService {
	constructor(private readonly prismaService: PrismaService) {}

	async create(user: JwtPayload, data: CreateAutomationFieldDTO) {
		const automation = await this.prismaService.automation.findUnique({ where: { id: data.automationId } });

		if (user.role != Roles.ADMIN && automation?.userId != user.sub) {
			throw new ForbiddenException('You do not have permission to make this change.');
		}

		return await this.prismaService.automationField.create({ data: { ...data, userId: user.sub } });
	}

	async edit(user: JwtPayload, automationFieldId: string, data: EditAutomationFieldDTO) {
		const automationField = await this.prismaService.automationField.findUnique({
			where: { id: automationFieldId },
		});

		if (user.role != Roles.ADMIN && automationField?.userId != user.sub) {
			throw new ForbiddenException('You do not have permission to make this change.');
		}

		return await this.prismaService.automationField.update({ data: { ...data }, where: { id: automationFieldId } });
	}

	async allFieldsByAutomation(automationId: string) {
		return await this.prismaService.automationField.findMany({ where: { automationId } });
	}
}
