import { jwtDecode } from 'jwt-decode';

interface UserToken {
	sub: string;
	username: string;
	email: string;
	role: string;
	exp: number;
	type: string;
}

export const getUserInfo = () => {
	const token = localStorage.getItem('qa-user');
	if (!token) return null;

	try {
		const user = jwtDecode(token) as UserToken;

		const currentTime = Date.now() / 1000;
		if (user.exp < currentTime) {
			return null;
		}

		return {
			sub: user.sub,
			username: user.username,
			email: user.email,
			role: user.role,
		};
	} catch (error) {
		return null;
	}
};
