import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { CreateUserDTO, EditUserByAdminDTO, ToggleUserStatusDTO } from './dtos/admin.dto';
import { AdminService } from './admin.service';

import { AuthGuard } from 'src/common/guards/auth.guard';
import { RoleGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Roles as RoleEnum } from '@prisma/client';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('admin')
export class AdminController {
	constructor(private readonly adminService: AdminService) {}

	@ApiBearerAuth()
	@Roles(RoleEnum.ADMIN)
	@UseGuards(AuthGuard, RoleGuard)
	@Post('/user/create-user')
	async createUser(@Body() body: CreateUserDTO) {
		return await this.adminService.createUser(body);
	}

	@ApiBearerAuth()
	@Roles(RoleEnum.ADMIN)
	@UseGuards(AuthGuard, RoleGuard)
	@Patch('/user/:id/status')
	async toggleStatus(@Param('id') id: string, @Body() data: ToggleUserStatusDTO) {
		return await this.adminService.toggleStatus(id, data);
	}

	@ApiBearerAuth()
	@Roles(RoleEnum.ADMIN)
	@UseGuards(AuthGuard, RoleGuard)
	@Patch('/user/:id/edit-user')
	async editUser(@Param('id') id: string, @Body() data: EditUserByAdminDTO) {
		return await this.adminService.editUser(id, data);
	}

	@ApiBearerAuth()
	@Roles(RoleEnum.ADMIN)
	@UseGuards(AuthGuard, RoleGuard)
	@Get('/user/all')
	async getAll() {
		return await this.adminService.getAll();
	}
}
