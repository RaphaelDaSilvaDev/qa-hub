import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const ThemeToggle: React.FC = () => {
	const { theme, toggleTheme } = useTheme();

	return (
		<button
			onClick={toggleTheme}
			className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 border border-gray-200 dark:border-gray-600"
			title={`Alternar para modo ${theme === 'light' ? 'escuro' : 'claro'}`}
		>
			{theme === 'light' ? (
				<Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
			) : (
				<Sun className="w-5 h-5 text-yellow-500" />
			)}
		</button>
	);
};
