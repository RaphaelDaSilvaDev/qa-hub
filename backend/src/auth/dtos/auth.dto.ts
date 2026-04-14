import { IsEmail, IsOptional, IsString } from 'class-validator';

export class SignUpDTO {
	@IsString()
	username!: string;

	@IsEmail()
	email!: string;

	@IsString()
	password!: string;
}

export class SignInDTO {
	@IsEmail()
	email!: string;

	@IsString()
	password!: string;
}

export class EditUserDTO {
	@IsOptional()
	@IsString()
	username?: string;

	@IsOptional()
	@IsString()
	password?: string;
}
