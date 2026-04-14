import { Module } from '@nestjs/common';
import { AutomationFieldsController } from './automation-fields.controller';
import { AutomationFieldsService } from './automation-fields.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
	controllers: [AutomationFieldsController],
	providers: [AutomationFieldsService, PrismaService],
})
export class AutomationFieldsModule {}
