import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';

export async function hashPassword(password: string): Promise<string> {
	const saltsRounds = 10;
	return bcrypt.hash(password, saltsRounds);
}

export async function comparePasswords(password: string, hash: string): Promise<boolean> {
	return bcrypt.compare(password, hash);
}

export function generateRamdomPassword(length = 12): string {
	return randomBytes(length).toString('base64').slice(0, length);
}
