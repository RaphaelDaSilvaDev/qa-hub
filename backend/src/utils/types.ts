import { Roles } from '@prisma/client';

export interface JwtPayload {
	sub: string;
	email: string;
	username: string;
	role: Roles;
}

export interface RequestWithUser extends Request {
	user: JwtPayload;
}
