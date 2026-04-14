import { Controller, Get, UseGuards } from '@nestjs/common';
import { RolesService } from './roles.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Roles as RoleEnum } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { RoleGuard } from 'src/common/guards/roles.guard';

@Controller('roles')
export class RolesController {
	constructor(private readonly rolesService: RolesService) {}

	@ApiBearerAuth()
	@Roles(RoleEnum.ADMIN)
	@UseGuards(AuthGuard, RoleGuard)
	@Get('/all')
	async getAll() {
		return this.rolesService.getAll();
	}
}
