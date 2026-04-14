import React, { useState } from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CreateTest: React.FC = () => {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		title: '',
		description: '',
		priority: 'Medium',
		project: '',
		steps: [''],
		expectedResult: '',
	});

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const addStep = () => {
		setFormData((prev) => ({
			...prev,
			steps: [...prev.steps, ''],
		}));
	};

	const updateStep = (index: number, value: string) => {
		setFormData((prev) => ({
			...prev,
			steps: prev.steps.map((step, i) => (i === index ? value : step)),
		}));
	};

	const removeStep = (index: number) => {
		setFormData((prev) => ({
			...prev,
			steps: prev.steps.filter((_, i) => i !== index),
		}));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// Here you would typically send the data to your backend
		console.log('Creating test case:', formData);
		navigate('/tests');
	};

	return (
		<div className="space-y-6">
			<div className="flex items-center space-x-4">
				<button
					onClick={() => navigate('/tests')}
					className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
				>
					<ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
				</button>
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Criar Caso de Teste</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">Adicione um novo caso de teste ao projeto</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className="space-y-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Informações Básicas</h2>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Título do Teste *
							</label>
							<input
								type="text"
								name="title"
								value={formData.title}
								onChange={handleInputChange}
								required
								className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								placeholder="Ex: Login com credenciais válidas"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Projeto *
							</label>
							<select
								name="project"
								value={formData.project}
								onChange={handleInputChange}
								required
								className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							>
								<option value="">Selecione um projeto</option>
								<option value="E-commerce Platform">E-commerce Platform</option>
								<option value="User Management">User Management</option>
								<option value="Mobile App">Mobile App</option>
							</select>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
								Prioridade
							</label>
							<select
								name="priority"
								value={formData.priority}
								onChange={handleInputChange}
								className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							>
								<option value="Low">Baixa</option>
								<option value="Medium">Média</option>
								<option value="High">Alta</option>
								<option value="Critical">Crítica</option>
							</select>
						</div>
					</div>

					<div className="mt-6">
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
							Descrição
						</label>
						<textarea
							name="description"
							value={formData.description}
							onChange={handleInputChange}
							rows={3}
							className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							placeholder="Descreva o objetivo do teste..."
						/>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<div className="flex items-center justify-between mb-4">
						<h2 className="text-lg font-semibold text-gray-900 dark:text-white">Passos do Teste</h2>
						<button
							type="button"
							onClick={addStep}
							className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
						>
							Adicionar Passo
						</button>
					</div>

					<div className="space-y-3">
						{formData.steps.map((step, index) => (
							<div key={index} className="flex items-center space-x-3">
								<span className="flex-shrink-0 w-6 h-6 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 rounded-full flex items-center justify-center text-sm font-medium">
									{index + 1}
								</span>
								<input
									type="text"
									value={step}
									onChange={(e) => updateStep(index, e.target.value)}
									className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									placeholder={`Passo ${index + 1}`}
								/>
								{formData.steps.length > 1 && (
									<button
										type="button"
										onClick={() => removeStep(index)}
										className="text-red-500 hover:text-red-700 text-sm"
									>
										Remover
									</button>
								)}
							</div>
						))}
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Resultado Esperado</h2>
					<textarea
						name="expectedResult"
						value={formData.expectedResult}
						onChange={handleInputChange}
						rows={4}
						className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
						placeholder="Descreva o resultado esperado após executar os passos..."
					/>
				</div>

				<div className="flex justify-end space-x-4">
					<button
						type="button"
						onClick={() => navigate('/tests')}
						className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
					>
						Cancelar
					</button>
					<button
						type="submit"
						className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
					>
						<Save className="w-4 h-4" />
						<span>Salvar Teste</span>
					</button>
				</div>
			</form>
		</div>
	);
};
