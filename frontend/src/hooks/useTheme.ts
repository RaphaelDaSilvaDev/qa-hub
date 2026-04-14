import { useState, useEffect } from 'react';
import { Theme } from '../types';

export const useTheme = () => {
	const [theme, setTheme] = useState<Theme>(() => {
		// Verifica se há um tema salvo no localStorage
		const savedTheme = localStorage.getItem('qa-dashboard-theme');
		if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
			return savedTheme as Theme;
		}

		// Se não há tema salvo, verifica a preferência do sistema
		if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
			return 'dark';
		}

		return 'light';
	});

	useEffect(() => {
		const root = window.document.documentElement;

		// Remove ambas as classes primeiro
		root.classList.remove('light', 'dark');

		// Adiciona a classe do tema atual
		root.classList.add(theme);

		// Salva no localStorage
		localStorage.setItem('qa-dashboard-theme', theme);
	}, [theme]);

	const toggleTheme = () => {
		setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
	};

	return { theme, toggleTheme };
};
