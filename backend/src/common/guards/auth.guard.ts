import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(private jwtService: JwtService) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const request = context.switchToHttp().getRequest();

		const serviceToken = request.headers['x-api-key'];

		const token = this.extractTokenFromHeader(request);

		if (!token && !serviceToken) {
			throw new UnauthorizedException('Invalid token');
		}

		if (serviceToken === process.env.SERVICE_TOKEN) {
			return true;
		}

		if (token) {
			try {
				const payload = await this.jwtService.verifyAsync(token);
				request['user'] = payload;
			} catch {
				throw new UnauthorizedException('Invalid token');
			}
		}

		return true;
	}

	private extractTokenFromHeader(request: Request): string | undefined {
		const [type, token] = request.headers['authorization']?.split(' ') ?? [];
		return type === 'Bearer' ? token : undefined;
	}
}
