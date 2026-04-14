import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';

export const prismaErrorMap: Record<string, (error: any) => Error> = {
	P2002: (error) => new ConflictException(`Unique constraint failed on: ${error.meta?.target}`),
	P2003: () => new BadRequestException('Foreign key constraint failed'),
	P2025: () => new NotFoundException('Resource not found'),
};
