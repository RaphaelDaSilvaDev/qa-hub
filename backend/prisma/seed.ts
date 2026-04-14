import { PrismaClient, Roles, User } from '@prisma/client';
import { hashPassword } from '../src/utils/password.utils';

const prisma = new PrismaClient();

async function main() {
	const email = process.env.ADMIN_EMAIL || 'admin@email.com';
	const password = process.env.ADMIN_PASSWORD || 'admin';
	const hashedPassword = await hashPassword(password);

	const user = {
		username: 'Admin',
		email: email,
		password: hashedPassword,
		role: Roles.ADMIN,
		active: true,
	};

	const admin = await prisma.user.upsert({
		where: { email: email },
		update: {},
		create: {
			...user,
		},
	});
}

main()
	.catch((e) => {
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
