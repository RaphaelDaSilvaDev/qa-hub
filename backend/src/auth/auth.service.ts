import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EditUserDTO, SignInDTO, SignUpDTO } from './dtos/auth.dto';
import { comparePasswords, hashPassword } from 'src/utils/password.utils';
import { TokenUtils } from 'src/utils/token.utils';
import { JwtPayload } from 'src/utils/types';

@Injectable()
export class AuthService {
	constructor(
		private readonly prismaService: PrismaService,
		private readonly tokenUtils: TokenUtils,
	) {}

	async signup(data: SignUpDTO) {
		const hashedPassword = await hashPassword(data.password);

		const createdUser = await this.prismaService.user.create({ data: { ...data, password: hashedPassword } });

		return {
			id: createdUser.id,
			name: createdUser.username,
			email: createdUser.email,
		};
	}

	async signin(data: SignInDTO) {
		const user = await this.prismaService.user.findFirst({
			where: {
				email: data.email,
			},
		});

		if (!user) {
			throw new UnauthorizedException('Invalid credentials');
		}

		const isPasswordValid = await comparePasswords(data.password, user.password);
		if (!isPasswordValid) {
			throw new UnauthorizedException('Invalid credentials');
		}

		const tokenPayload: JwtPayload = {
			sub: user.id,
			username: user.username,
			email: user.email,
			role: user.role,
		};
		const access_token = await this.tokenUtils.generateToken(tokenPayload);

		return {
			access_token,
		};
	}

	async editUser(id: string, data: EditUserDTO) {
		if (data.password) {
			data.password = await hashPassword(data.password);
		}

		const updatedUser = await this.prismaService.user.update({ where: { id }, data: { ...data } });
		return {
			id: updatedUser.id,
			name: updatedUser.username,
			email: updatedUser.email,
		};
	}
}
