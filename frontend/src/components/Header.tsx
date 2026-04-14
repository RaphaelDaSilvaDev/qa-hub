import React from 'react';
import { Bell, Search, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '../hooks/useAuth';

export const Header: React.FC = () => {
	const navigate = useNavigate();
	const { user, logout } = useAuth();

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	return (
		<header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-6 p-4">
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-4">
					<h1 className="text-2xl font-bold text-gray-900 dark:text-white"></h1>
				</div>

				<div className="flex items-center space-x-4">
					{/* Search */}
					<div className="relative hidden md:block">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
						<input
							type="text"
							placeholder="Search tests, projects..."
							className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
						/>
					</div>

					{/* Notifications */}
					<button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 relative">
						<Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
						<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
							3
						</span>
					</button>

					<ThemeToggle />

					{/* User Profile */}
					<div className="relative group">
						<div className="flex items-center space-x-3 cursor-pointer">
							<div className="hidden md:block text-right">
								<p className="text-sm font-medium text-gray-900 dark:text-white">
									{user?.username || 'Usuário'}
								</p>
								<p className="text-xs text-gray-500 dark:text-gray-400">
									{user?.role || 'QA Engineer'}
								</p>
							</div>
							<div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
								<User className="w-4 h-4 text-white" />
							</div>
						</div>

						{/* Dropdown Menu */}
						<div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
							<div className="py-2">
								<button
									onClick={() => navigate('/settings/profile')}
									className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
								>
									<User className="w-4 h-4" />
									<span>Perfil</span>
								</button>
								<hr className="my-1 border-gray-200 dark:border-gray-600" />
								<button
									onClick={handleLogout}
									className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
								>
									<LogOut className="w-4 h-4" />
									<span>Sair</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
};
