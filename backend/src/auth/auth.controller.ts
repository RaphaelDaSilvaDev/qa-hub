import { Body, Controller, Get, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { EditUserDTO, SignInDTO, SignUpDTO } from './dtos/auth.dto';
import { AuthService } from './auth.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RequestWithUser } from 'src/utils/types';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@Post('/signup')
	async signup(@Body() body: SignUpDTO) {
		return await this.authService.signup(body);
	}

	@Post('/signin')
	async signin(@Body() body: SignInDTO) {
		return await this.authService.signin(body);
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Get('/me')
	async me(@Request() request) {
		return request.user;
	}

	@ApiBearerAuth()
	@UseGuards(AuthGuard)
	@Patch('/edit-user')
	async editUser(@Request() request, @Body() body: EditUserDTO) {
		const { user } = request as RequestWithUser;
		return await this.authService.editUser(user.sub, body);
	}
}
