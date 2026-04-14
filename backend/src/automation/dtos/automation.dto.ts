import { Roles } from '@prisma/client';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateAutomationDTO {
	@IsString()
	name!: string;

	@IsString()
	baseCommand!: string;
}

export class EditAutomationDTO {
	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@IsString()
	baseCommand?: string;

	@IsOptional()
	@IsBoolean()
	active?: boolean;
}

export interface UserAutomationDTO {
	sub: string;
	role: Roles;
}
