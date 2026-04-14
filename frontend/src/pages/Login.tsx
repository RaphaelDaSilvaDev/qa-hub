import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, TestTube, Mail, Lock, AlertCircle } from 'lucide-react';
import { ThemeToggle } from '../components/ThemeToggle';
import api from '../services/api';

export const Login: React.FC = () => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		email: '',
		password: '',
	});
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		if (error) setError(''); // Limpa o erro quando o usuário digita
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError('');

		// Simulação de autenticação
		try {
			const body = {
				email: formData.email,
				password: formData.password,
			};

			const response = await api.post(`/auth/signin`, body);

			// Salva dados do usuário no localStorage (simulação)
			localStorage.setItem(
				'qa-user',
				JSON.stringify({
					access_token: response.data.access_token,
					//refresh_token: response.data.refresh_token,
				}),
			);

			navigate('/dashboard');
		} catch (err) {
			console.log(err.response);
			if (err.response.status == 401) {
				setError(err.response.data.detail.toString());
			} else {
				setError('Erro ao fazer login. Tente novamente.');
			}
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
			{/* Theme Toggle */}
			<div className="absolute top-4 right-4">
				<ThemeToggle />
			</div>

			<div className="w-full max-w-md">
				{/* Logo e Header */}
				<div className="text-center mb-8">
					<div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
						<TestTube className="w-8 h-8 text-white" />
					</div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">QA Dashboard</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">Sistema de Gestão de Testes de Qualidade</p>
				</div>

				{/* Card de Login */}
				<div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
					<div className="mb-6">
						<h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Bem-vindo de volta</h2>
						<p className="text-gray-600 dark:text-gray-400">Faça login para acessar o sistema</p>
					</div>

					{/* Formulário */}
					<form onSubmit={handleSubmit} className="space-y-6">
						{/* Email */}
						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Email
							</label>
							<div className="relative">
								<Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
								<input
									type="email"
									name="email"
									value={formData.email}
									onChange={handleInputChange}
									required
									className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
									placeholder="seu@email.com"
								/>
							</div>
						</div>

						{/* Senha */}
						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Senha
							</label>
							<div className="relative">
								<Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
								<input
									type={showPassword ? 'text' : 'password'}
									name="password"
									value={formData.password}
									onChange={handleInputChange}
									required
									className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
									placeholder="••••••••"
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
								>
									{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
								</button>
							</div>
						</div>

						{/* Erro */}
						{error && (
							<div className="flex items-center space-x-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
								<AlertCircle className="w-5 h-5 text-red-500" />
								<p className="text-sm text-red-700 dark:text-red-400">{error}</p>
							</div>
						)}

						{/* Botão de Login */}
						<button
							type="submit"
							disabled={isLoading}
							className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
						>
							{isLoading ? (
								<>
									<div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
									<span>Entrando...</span>
								</>
							) : (
								<span>Entrar</span>
							)}
						</button>
					</form>

					{/* Links adicionais */}
					<div className="mt-6 text-center">
						<button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
							Esqueceu sua senha?
						</button>
					</div>
				</div>

				{/* Footer */}
				<div className="text-center mt-8">
					<p className="text-sm text-gray-500 dark:text-gray-400">
						© 2024 QA Dashboard. Sistema de Gestão de Testes.
					</p>
				</div>
			</div>
		</div>
	);
};
