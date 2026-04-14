import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDTO, EditUserByAdminDTO, ToggleUserStatusDTO } from './dtos/admin.dto';
import { generateRamdomPassword, hashPassword } from 'src/utils/password.utils';

@Injectable()
export class AdminService {
	constructor(private readonly prismaService: PrismaService) {}

	async createUser(data: CreateUserDTO) {
		const password = generateRamdomPassword();
		const hashedPassword = await hashPassword(password);

		const createdUser = await this.prismaService.user.create({ data: { ...data, password: hashedPassword } });

		return {
			id: createdUser.id,
			name: createdUser.username,
			email: createdUser.email,
			password: password,
		};
	}

	async toggleStatus(id: string, data: ToggleUserStatusDTO) {
		const updatedUser = await this.prismaService.user.update({ where: { id }, data: { active: data.active } });
		return {
			id: updatedUser.id,
			name: updatedUser.username,
			active: updatedUser.active,
		};
	}

	async editUser(id: string, data: EditUserByAdminDTO) {
		if (data.password) {
			data.password = await hashPassword(data.password);
		}

		const updatedUser = await this.prismaService.user.update({ where: { id }, data: { ...data } });
		return {
			id: updatedUser.id,
			name: updatedUser.username,
			email: updatedUser.email,
			role: updatedUser.role,
		};
	}

	async getAll() {
		return await this.prismaService.user.findMany();
	}
}
