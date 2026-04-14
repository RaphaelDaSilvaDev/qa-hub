import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './types';
import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class TokenUtils {
	constructor(private readonly jwtService: JwtService) {}

	async generateToken(payload: JwtPayload): Promise<string> {
		return await this.jwtService.signAsync(payload);
	}

	async verifyToken(token: string) {
		try {
			return await this.jwtService.verifyAsync(token);
		} catch (error) {
			throw new UnauthorizedException('Invalid or Expired token');
		}
	}
}
