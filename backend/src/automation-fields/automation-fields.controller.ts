import { Body, Controller, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { AutomationFieldsService } from './automation-fields.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { CreateAutomationFieldDTO, EditAutomationFieldDTO } from './dtos/automaion-fields.dto';
import { RequestWithUser } from 'src/utils/types';

@Controller('automation-fields')
export class AutomationFieldsController {
	constructor(private readonly automationFieldsService: AutomationFieldsService) {}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Post('/create')
	async create(@Request() request, @Body() body: CreateAutomationFieldDTO) {
		const { user } = request as RequestWithUser;
		return await this.automationFieldsService.create(user, body);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Patch('/edit/:id')
	async edit(@Request() request, @Param('id') id: string, @Body() body: EditAutomationFieldDTO) {
		const { user } = request as RequestWithUser;
		return await this.automationFieldsService.edit(user, id, body);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/:id')
	async getFieldsByAutomation(@Param('id') id: string) {
		return await this.automationFieldsService.allFieldsByAutomation(id);
	}
}
