import { useState, useEffect } from 'react';
import { getUserInfo } from '../utils/auth';

interface User {
	sub: string;
	username: string;
	email: string;
	role: string;
}

export const useAuth = () => {
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		// Verifica se há um usuário logado no localStorage
		const savedUser = getUserInfo();
		if (savedUser) {
			try {
				setUser(savedUser);
			} catch (error) {
				console.error('Erro ao carregar usuário:', error);
				localStorage.removeItem('qa-user');
			}
		} else {
			logout();
		}
		setIsLoading(false);
	}, []);

	const login = (userData: User) => {
		setUser(userData);
		localStorage.setItem('qa-user', JSON.stringify(userData));
	};

	const logout = () => {
		setUser(null);
		localStorage.removeItem('qa-user');
	};

	const isAuthenticated = !!user;

	return {
		user,
		isLoading,
		isAuthenticated,
		login,
		logout,
	};
};
