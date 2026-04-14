import React, { useState } from 'react';
import { Bell, Mail, Monitor, Moon, Sun, Globe, Save, Shield, Key } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const Preferences: React.FC = () => {
	const { theme, toggleTheme } = useTheme();
	const [preferences, setPreferences] = useState({
		notifications: {
			email: true,
			browser: true,
			testCompletion: true,
			dailyReports: false,
			weeklyReports: true,
		},
		display: {
			language: 'pt-BR',
			timezone: 'America/Sao_Paulo',
			dateFormat: 'DD/MM/YYYY',
		},
		privacy: {
			profileVisibility: 'team',
			activityTracking: true,
			dataSharing: false,
		},
	});

	const handleNotificationChange = (key: string, value: boolean) => {
		setPreferences((prev) => ({
			...prev,
			notifications: {
				...prev.notifications,
				[key]: value,
			},
		}));
	};

	const handleDisplayChange = (key: string, value: string) => {
		setPreferences((prev) => ({
			...prev,
			display: {
				...prev.display,
				[key]: value,
			},
		}));
	};

	const handlePrivacyChange = (key: string, value: boolean | string) => {
		setPreferences((prev) => ({
			...prev,
			privacy: {
				...prev.privacy,
				[key]: value,
			},
		}));
	};

	const handleSave = () => {
		console.log('Saving preferences:', preferences);
		// Here you would typically send the data to your backend
	};

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Preferências</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">Personalize sua experiência no QA Dashboard</p>
				</div>
				<button
					onClick={handleSave}
					className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
				>
					<Save className="w-4 h-4" />
					<span>Salvar Preferências</span>
				</button>
			</div>

			{/* Theme Settings */}
			<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
				<div className="flex items-center space-x-3 mb-6">
					<Monitor className="w-5 h-5 text-gray-600 dark:text-gray-300" />
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Aparência</h3>
				</div>

				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<div>
							<label className="text-sm font-medium text-gray-900 dark:text-white">Tema</label>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								Escolha entre tema claro ou escuro
							</p>
						</div>
						<button
							onClick={toggleTheme}
							className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
						>
							{theme === 'light' ? (
								<>
									<Sun className="w-4 h-4" />
									<span>Claro</span>
								</>
							) : (
								<>
									<Moon className="w-4 h-4" />
									<span>Escuro</span>
								</>
							)}
						</button>
					</div>
				</div>
			</div>

			{/* Notification Settings */}
			<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
				<div className="flex items-center space-x-3 mb-6">
					<Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notificações</h3>
				</div>

				<div className="space-y-4">
					{[
						{
							key: 'email',
							label: 'Notificações por Email',
							description: 'Receber notificações importantes por email',
						},
						{
							key: 'browser',
							label: 'Notificações do Navegador',
							description: 'Mostrar notificações push no navegador',
						},
						{
							key: 'testCompletion',
							label: 'Conclusão de Testes',
							description: 'Notificar quando testes forem concluídos',
						},
						{
							key: 'dailyReports',
							label: 'Relatórios Diários',
							description: 'Receber resumo diário das atividades',
						},
						{
							key: 'weeklyReports',
							label: 'Relatórios Semanais',
							description: 'Receber resumo semanal das atividades',
						},
					].map((item) => (
						<div key={item.key} className="flex items-center justify-between">
							<div>
								<label className="text-sm font-medium text-gray-900 dark:text-white">
									{item.label}
								</label>
								<p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
							</div>
							<label className="relative inline-flex items-center cursor-pointer">
								<input
									type="checkbox"
									className="sr-only peer"
									checked={
										preferences.notifications[item.key as keyof typeof preferences.notifications]
									}
									onChange={(e) => handleNotificationChange(item.key, e.target.checked)}
								/>
								<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
							</label>
						</div>
					))}
				</div>
			</div>

			{/* Display Settings */}
			<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
				<div className="flex items-center space-x-3 mb-6">
					<Globe className="w-5 h-5 text-gray-600 dark:text-gray-300" />
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Localização e Formato</h3>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
							Idioma
						</label>
						<select
							value={preferences.display.language}
							onChange={(e) => handleDisplayChange('language', e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
						>
							<option value="pt-BR">Português (Brasil)</option>
							<option value="en-US">English (US)</option>
							<option value="es-ES">Español</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
							Fuso Horário
						</label>
						<select
							value={preferences.display.timezone}
							onChange={(e) => handleDisplayChange('timezone', e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
						>
							<option value="America/Sao_Paulo">São Paulo (GMT-3)</option>
							<option value="America/New_York">New York (GMT-5)</option>
							<option value="Europe/London">London (GMT+0)</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
							Formato de Data
						</label>
						<select
							value={preferences.display.dateFormat}
							onChange={(e) => handleDisplayChange('dateFormat', e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
						>
							<option value="DD/MM/YYYY">DD/MM/YYYY</option>
							<option value="MM/DD/YYYY">MM/DD/YYYY</option>
							<option value="YYYY-MM-DD">YYYY-MM-DD</option>
						</select>
					</div>
				</div>
			</div>

			{/* Privacy Settings */}
			<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
				<div className="flex items-center space-x-3 mb-6">
					<Shield className="w-5 h-5 text-gray-600 dark:text-gray-300" />
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Privacidade e Segurança</h3>
				</div>

				<div className="space-y-6">
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
							Visibilidade do Perfil
						</label>
						<select
							value={preferences.privacy.profileVisibility}
							onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white max-w-xs"
						>
							<option value="public">Público</option>
							<option value="team">Apenas Equipe</option>
							<option value="private">Privado</option>
						</select>
					</div>

					<div className="flex items-center justify-between">
						<div>
							<label className="text-sm font-medium text-gray-900 dark:text-white">
								Rastreamento de Atividade
							</label>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								Permitir coleta de dados para melhorar a experiência
							</p>
						</div>
						<label className="relative inline-flex items-center cursor-pointer">
							<input
								type="checkbox"
								className="sr-only peer"
								checked={preferences.privacy.activityTracking}
								onChange={(e) => handlePrivacyChange('activityTracking', e.target.checked)}
							/>
							<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
						</label>
					</div>

					<div className="flex items-center justify-between">
						<div>
							<label className="text-sm font-medium text-gray-900 dark:text-white">
								Compartilhamento de Dados
							</label>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								Compartilhar dados agregados para análises
							</p>
						</div>
						<label className="relative inline-flex items-center cursor-pointer">
							<input
								type="checkbox"
								className="sr-only peer"
								checked={preferences.privacy.dataSharing}
								onChange={(e) => handlePrivacyChange('dataSharing', e.target.checked)}
							/>
							<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
						</label>
					</div>

					<div className="pt-4 border-t border-gray-200 dark:border-gray-600">
						<button className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
							<Key className="w-4 h-4" />
							<span>Alterar Senha</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
