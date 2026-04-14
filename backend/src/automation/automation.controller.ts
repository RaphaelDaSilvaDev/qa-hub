import { Body, Controller, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { AutomationService } from './automation.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { CreateAutomationDTO, EditAutomationDTO } from './dtos/automation.dto';
import { RequestWithUser } from 'src/utils/types';

@Controller('automation')
export class AutomationController {
	constructor(private readonly automationService: AutomationService) {}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Post('/create')
	async create(@Request() request, @Body() body: CreateAutomationDTO) {
		const { user } = request as RequestWithUser;
		return await this.automationService.create(user.sub, body);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/all')
	async getAll() {
		return await this.automationService.getAll();
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/all-mine')
	async getAllMine(@Request() request) {
		const { user } = request as RequestWithUser;
		return await this.automationService.getAllMine(user.sub);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Patch('/edit/:id')
	async edit(@Request() request, @Param('id') id: string, @Body() body: EditAutomationDTO) {
		const { user } = request as RequestWithUser;
		return await this.automationService.edit(user, id, body);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/:id')
	async getById(@Param('id') id: string) {
		return await this.automationService.getById(id);
	}
}
