import { Module } from '@nestjs/common';
import { RolesController } from './roles.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { RolesService } from './roles.service';

@Module({
	controllers: [RolesController],
	providers: [RolesService, PrismaService],
})
export class RolesModule {}
