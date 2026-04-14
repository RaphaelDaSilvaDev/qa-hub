import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { ConfigModule } from '@nestjs/config';
import { AdminModule } from './admin/admin.module';
import { RolesModule } from './roles/roles.module';
import { AutomationModule } from './automation/automation.module';
import { AutomationFieldsModule } from './automation-fields/automation-fields.module';
import { AutomationExecutionModule } from './automation-execution/automation-execution.module';
import { AutomationQueueModule } from './automation-queue/automation-queue.module';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		AuthModule,
		AdminModule,
		RolesModule,
		AutomationModule,
		AutomationFieldsModule,
		AutomationExecutionModule,
		AutomationQueueModule,
	],
	providers: [PrismaService],
})
export class AppModule {}
