import { ApiProperty } from '@nestjs/swagger';
import { Roles } from '@prisma/client';
import { IsBoolean, IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateUserDTO {
	@IsString()
	username!: string;

	@IsEmail()
	email!: string;

	@ApiProperty({ enum: Roles })
	@IsEnum(Roles, {
		message: `O campo role deve ser um dos seguintes valores: ${Object.values(Roles).join(', ')}`,
	})
	@IsOptional()
	role!: Roles;
}

export class EditUserByAdminDTO {
	@IsOptional()
	@IsString()
	username?: string;

	@IsOptional()
	@IsString()
	password?: string;

	@ApiProperty({ enum: Roles })
	@IsEnum(Roles, {
		message: `O campo role deve ser um dos seguintes valores: ${Object.values(Roles).join(', ')}`,
	})
	@IsOptional()
	role?: Roles;
}

export class ToggleUserStatusDTO {
	@IsBoolean()
	active!: boolean;
}
