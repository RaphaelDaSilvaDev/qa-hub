import { Module } from '@nestjs/common';
import { AutomationExecutionController } from './automation-execution.controller';
import { AutomationExecutionService } from './automation-execution.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { AutomationQueueModule } from 'src/automation-queue/automation-queue.module';

@Module({
	imports: [AutomationQueueModule],
	controllers: [AutomationExecutionController],
	providers: [AutomationExecutionService, PrismaService],
})
export class AutomationExecutionModule {}
