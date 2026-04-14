import { ApiProperty } from '@nestjs/swagger';
import { FieldTypes } from '@prisma/client';
import { IsBoolean, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAutomationFieldDTO {
	@IsString()
	name!: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsString()
	automationId!: string;

	@IsOptional()
	@IsBoolean()
	isNullable?: boolean;

	@IsOptional()
	@IsBoolean()
	IsArray?: boolean;

	@ApiProperty({ enum: FieldTypes })
	@IsEnum(FieldTypes, {
		message: `O campo fieldType deve ser um dos seguintes valores: ${Object.values(FieldTypes).join(', ')}`,
	})
	fieldType!: FieldTypes;

	@IsOptional()
	@IsString()
	regexPattern?: string;

	@IsOptional()
	@IsNumber()
	minValue?: number;

	@IsOptional()
	@IsNumber()
	maxValue?: number;

	@IsOptional()
	@IsString()
	defaultValue?: string;
}

export class EditAutomationFieldDTO {
	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsOptional()
	@IsBoolean()
	isNullable?: boolean;

	@IsOptional()
	@IsBoolean()
	IsArray?: boolean;

	@IsOptional()
	@ApiProperty({ enum: FieldTypes })
	@IsEnum(FieldTypes, {
		message: `O campo fieldType deve ser um dos seguintes valores: ${Object.values(FieldTypes).join(', ')}`,
	})
	fieldType?: FieldTypes;

	@IsOptional()
	@IsString()
	regexPattern?: string;

	@IsOptional()
	@IsNumber()
	minValue?: number;

	@IsOptional()
	@IsNumber()
	maxValue?: number;

	@IsOptional()
	@IsString()
	defaultValue?: string;

	@IsOptional()
	@IsBoolean()
	active?: boolean;
}
