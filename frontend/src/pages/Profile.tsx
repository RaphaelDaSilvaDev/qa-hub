import React, { useEffect, useState } from 'react';
import { User, Mail, Calendar, Camera, Save, Edit, LockIcon } from 'lucide-react';
import api from '../services/api';
import { User as UserResponse } from '../types';

export const Profile: React.FC = () => {
	const [isEditing, setIsEditing] = useState(false);
	const [formData, setFormData] = useState({
		username: '',
		email: '',
		role: '',
		password: '',
	});

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		console.log('Updating profile:', formData);
		setIsEditing(false);
	};

	useEffect(() => {
		const fetchProfile = async () => {
			try {
				const response = (await api.get<UserResponse>(`/auth/me`)).data;

				setFormData({
					username: response.username,
					email: response.email,
					role: response.role,
					password: '',
				});
			} catch (error) {
				console.error('Erro na request', error);
			}
		};

		fetchProfile();
	}, []);

	console.log(formData);

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Perfil do Usuário</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">
						Gerencie suas informações pessoais e profissionais
					</p>
				</div>
				<button
					onClick={() => setIsEditing(!isEditing)}
					className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
				>
					<Edit className="w-4 h-4" />
					<span>{isEditing ? 'Cancelar' : 'Editar Perfil'}</span>
				</button>
			</div>

			{/* Profile Header */}
			<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
				<div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
				<div className="px-6 pb-6">
					<div className="flex flex-col sm:flex-row sm:items-end sm:space-x-6 -mt-16 relative">
						<div className="relative">
							<div className="w-32 h-32 bg-white dark:bg-gray-800 rounded-full border-4 border-white dark:border-gray-800 flex items-center justify-center">
								<User className="w-16 h-16 text-gray-400" />
							</div>
							{isEditing && (
								<button className="absolute bottom-2 right-2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-colors">
									<Camera className="w-4 h-4" />
								</button>
							)}
						</div>
						<div className="mt-4 sm:mt-0 sm:pb-4">
							<h2 className="text-2xl font-bold text-gray-900 dark:text-white">{formData.username}</h2>
							<p className="text-gray-600 dark:text-gray-400">{formData.role}</p>
						</div>
					</div>
				</div>
			</div>

			{/* Profile Form */}
			<form onSubmit={handleSubmit} className="space-y-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Informações Pessoais</h3>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Nome Completo
							</label>
							<div className="relative">
								<User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
								<input
									type="text"
									name="username"
									value={formData.username}
									onChange={handleInputChange}
									disabled={!isEditing}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-500"
								/>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Email
							</label>
							<div className="relative">
								<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
								<input
									type="email"
									name="email"
									value={formData.email}
									onChange={handleInputChange}
									disabled={!isEditing}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-500"
								/>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Senha
							</label>
							<div className="relative">
								<LockIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
								<input
									type="password"
									name="password"
									placeholder="********"
									value={formData.password}
									onChange={handleInputChange}
									disabled={!isEditing}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-500"
								/>
							</div>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
						Informações Profissionais
					</h3>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Cargo
							</label>
							<div className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white bg-gray-50 dark:bg-gray-800 text-gray-100">
								<text>{formData.role}</text>
							</div>
						</div>
					</div>
				</div>

				{isEditing && (
					<div className="flex justify-end space-x-4">
						<button
							type="button"
							onClick={() => setIsEditing(false)}
							className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
						>
							Cancelar
						</button>
						<button
							type="submit"
							className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
						>
							<Save className="w-4 h-4" />
							<span>Salvar Alterações</span>
						</button>
					</div>
				)}
			</form>
		</div>
	);
};
