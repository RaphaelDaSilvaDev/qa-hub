import { ApiProperty } from '@nestjs/swagger';
import { ExecutionStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';

export class CreateAutomationExecutionDTO {
	@IsString()
	automationId!: string;

	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => ExecutionAutomationFieldDTO)
	fields!: ExecutionAutomationFieldDTO[];
}

class ExecutionAutomationFieldDTO {
	@IsString()
	fieldId!: string;

	@IsString()
	value!: string;
}

export class UpdateStatusExecutionDTO {
	@ApiProperty({ enum: ExecutionStatus })
	@IsEnum(ExecutionStatus, {
		message: `The status field must be one of the following values: ${Object.values(ExecutionStatus).join(',')}`,
	})
	status!: ExecutionStatus;

	@IsString()
	@IsOptional()
	logFilePath?: string;

	@IsNumber()
	@IsOptional()
	durationTime?: number;
}
