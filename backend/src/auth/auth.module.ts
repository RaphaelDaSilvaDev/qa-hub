import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from '../prisma/prisma.service';
import { TokenUtils } from 'src/utils/token.utils';

@Module({
	imports: [
		JwtModule.registerAsync({
			global: true,
			inject: [ConfigService],
			useFactory: async (configService: ConfigService) => ({
				secret: configService.get('JWT_SECRET'),
				signOptions: { expiresIn: Number(configService.get('EXPIRES_TOKEN')) },
			}),
		}),
	],
	controllers: [AuthController],
	providers: [AuthService, PrismaService, TokenUtils],
	exports: [TokenUtils],
})
export class AuthModule {}
