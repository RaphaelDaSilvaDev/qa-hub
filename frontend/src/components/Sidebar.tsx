import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
	TestTube,
	Plus,
	Play,
	BarChart3,
	FolderOpen,
	CheckCircle,
	Settings,
	User,
	Sliders,
	ChevronDown,
	ChevronRight,
	Menu,
	X,
	Bug,
	Home,
	EarthLock,
} from 'lucide-react';
import { MenuItem } from '../types';

const menuItems: MenuItem[] = [
	{
		id: 'home',
		label: 'Home',
		icon: Home,
		path: '/dashboard',
	},
	{
		id: 'tests',
		label: 'Testes',
		icon: TestTube,
		children: [
			{ id: 'create-test', label: 'Criar Caso de Teste', icon: Plus, path: '/tests/create' },
			{ id: 'view-tests', label: 'Ver Casos de Teste', icon: TestTube, path: '/tests' },
		],
	},
	{
		id: 'executions',
		label: 'Execuções',
		icon: Play,
		path: '/executions',
	},
	{
		id: 'reports',
		label: 'Relatórios',
		icon: BarChart3,
		children: [
			{ id: 'reports-project', label: 'Por Projeto', icon: FolderOpen, path: '/reports/project' },
			{ id: 'reports-status', label: 'Por Status', icon: CheckCircle, path: '/reports/status' },
		],
	},
	{
		id: 'settings',
		label: 'Configurações',
		icon: Settings,
		children: [
			{ id: 'profile', label: 'Perfil', icon: User, path: '/settings/profile' },
			{ id: 'preferences', label: 'Preferências', icon: Sliders, path: '/settings/preferences' },
			{ id: 'configurations', label: 'Variaveis', icon: EarthLock, path: '/settings/configurations' },
		],
	},
];

export const Sidebar: React.FC = () => {
	const [expandedItems, setExpandedItems] = useState<string[]>(['home']);
	const [isMobileOpen, setIsMobileOpen] = useState(false);

	const toggleExpanded = (itemId: string) => {
		setExpandedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]));
	};

	const MenuItem: React.FC<{ item: MenuItem; level?: number }> = ({ item, level = 0 }) => {
		const hasChildren = item.children && item.children.length > 0;
		const isExpanded = expandedItems.includes(item.id);
		const Icon = item.icon;

		if (hasChildren) {
			return (
				<div>
					<button
						onClick={() => toggleExpanded(item.id)}
						className={`w-full flex items-center px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 ${
							level > 0 ? 'pl-8' : ''
						}`}
					>
						<Icon className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-300" />
						<span className="flex-1 text-gray-900 dark:text-white font-medium">{item.label}</span>
						{isExpanded ? (
							<ChevronDown className="w-4 h-4 text-gray-500" />
						) : (
							<ChevronRight className="w-4 h-4 text-gray-500" />
						)}
					</button>
					{isExpanded && (
						<div className="bg-gray-50 dark:bg-gray-800">
							{item.children?.map((child) => (
								<MenuItem key={child.id} item={child} level={level + 1} />
							))}
						</div>
					)}
				</div>
			);
		}

		return (
			<NavLink
				to={item.path || '/'}
				className={({ isActive }) =>
					`flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 ${
						level > 0 ? 'pl-8' : ''
					} ${
						isActive
							? 'bg-blue-50 dark:bg-blue-900/20 border-r-2 border-blue-500 text-blue-700 dark:text-blue-300'
							: 'text-gray-900 dark:text-white'
					}`
				}
				onClick={() => setIsMobileOpen(false)}
			>
				<Icon className="w-5 h-5 mr-3 text-gray-600 dark:text-gray-300" />
				<span className="font-medium">{item.label}</span>
			</NavLink>
		);
	};

	return (
		<>
			{/* Mobile menu button */}
			<button
				onClick={() => setIsMobileOpen(!isMobileOpen)}
				className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-800 shadow-lg"
			>
				{isMobileOpen ? (
					<X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
				) : (
					<Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
				)}
			</button>

			{/* Sidebar */}
			<aside
				className={`fixed top-0 left-0 z-40 w-64 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-transform duration-300 ${
					isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
				}`}
			>
				<div className="flex flex-col h-full">
					<div className="p-6 border-b border-gray-200 dark:border-gray-700">
						<div className="flex items-center space-x-3">
							<div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
								<Bug className="w-5 h-5 text-white" />
							</div>
							<span className="text-xl font-bold text-gray-900 dark:text-white">QA Hub</span>
						</div>
					</div>

					<nav className="flex-1 overflow-y-auto py-4">
						{menuItems.map((item) => (
							<MenuItem key={item.id} item={item} />
						))}
					</nav>

					<div className="p-4 border-t border-gray-200 dark:border-gray-700">
						<div className="text-xs text-gray-500 dark:text-gray-400 text-center">QA Dashboard v1.0.0</div>
					</div>
				</div>
			</aside>

			{/* Mobile overlay */}
			{isMobileOpen && (
				<div
					className="lg:hidden fixed inset-0 z-30 bg-black bg-opacity-50"
					onClick={() => setIsMobileOpen(false)}
				/>
			)}
		</>
	);
};
