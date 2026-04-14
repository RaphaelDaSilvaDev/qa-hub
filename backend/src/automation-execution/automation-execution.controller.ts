import { Body, Controller, Post, UseGuards, Request, Get, Param, Patch } from '@nestjs/common';
import { AutomationExecutionService } from './automation-execution.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { CreateAutomationExecutionDTO, UpdateStatusExecutionDTO } from './dtos/automation-execution.dto';
import { RequestWithUser } from 'src/utils/types';

@Controller('automation-execution')
export class AutomationExecutionController {
	constructor(private readonly automationExecutionService: AutomationExecutionService) {}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Post('/create')
	async create(@Request() request, @Body() body: CreateAutomationExecutionDTO) {
		const { user } = request as RequestWithUser;
		return await this.automationExecutionService.create(user.sub, body);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/all')
	async getAll() {
		return await this.automationExecutionService.getAll();
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/all-mine')
	async gelAllMine(@Request() request) {
		const { user } = request as RequestWithUser;
		return await this.automationExecutionService.getAllMine(user.sub);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Patch('/update-status/:id')
	async updateStatus(@Param('id') id: string, @Body() body: UpdateStatusExecutionDTO) {
		return await this.automationExecutionService.updateStatus(id, body);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/check-status/:id')
	async checkStatus(@Param('id') id: string) {
		return await this.automationExecutionService.checkStatus(id);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/:id')
	async getById(@Param('id') id: string) {
		return await this.automationExecutionService.getById(id);
	}
}
