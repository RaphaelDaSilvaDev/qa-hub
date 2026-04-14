import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, Eye } from 'lucide-react';
import { TestCase } from '../types';

const mockTests: TestCase[] = [
	{
		id: '1',
		title: 'Login Functionality Test',
		description: 'Verify user can login with valid credentials',
		priority: 'High',
		status: 'Active',
		createdAt: '2024-01-15',
		updatedAt: '2024-01-20',
		project: 'E-commerce Platform',
	},
	{
		id: '2',
		title: 'Payment Process Test',
		description: 'Test end-to-end payment flow with different payment methods',
		priority: 'Critical',
		status: 'Active',
		createdAt: '2024-01-14',
		updatedAt: '2024-01-19',
		project: 'E-commerce Platform',
	},
	{
		id: '3',
		title: 'Registration Form Validation',
		description: 'Validate form inputs and error handling',
		priority: 'Medium',
		status: 'Draft',
		createdAt: '2024-01-13',
		updatedAt: '2024-01-18',
		project: 'User Management',
	},
];

export const Tests: React.FC = () => {
	const [tests] = useState<TestCase[]>(mockTests);
	const [searchTerm, setSearchTerm] = useState('');
	const [selectedPriority, setSelectedPriority] = useState('');

	const filteredTests = tests.filter((test) => {
		const matchesSearch =
			test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			test.description.toLowerCase().includes(searchTerm.toLowerCase());
		const matchesPriority = !selectedPriority || test.priority === selectedPriority;
		return matchesSearch && matchesPriority;
	});

	const getPriorityColor = (priority: string) => {
		switch (priority) {
			case 'Critical':
				return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
			case 'High':
				return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
			case 'Medium':
				return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
			case 'Low':
				return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
			default:
				return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
		}
	};

	const getStatusColor = (status: string) => {
		switch (status) {
			case 'Active':
				return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
			case 'Draft':
				return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
			case 'Deprecated':
				return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
			default:
				return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
		}
	};

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Casos de Teste</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">
						Gerencie e visualize todos os casos de teste
					</p>
				</div>
				<button className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
					<Plus className="w-4 h-4" />
					<span>Novo Teste</span>
				</button>
			</div>

			{/* Filters */}
			<div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
				<div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
					<div className="flex-1 relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
						<input
							type="text"
							placeholder="Buscar testes..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
						/>
					</div>
					<div className="flex space-x-4">
						<select
							value={selectedPriority}
							onChange={(e) => setSelectedPriority(e.target.value)}
							className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
						>
							<option value="">Todas as Prioridades</option>
							<option value="Critical">Crítica</option>
							<option value="High">Alta</option>
							<option value="Medium">Média</option>
							<option value="Low">Baixa</option>
						</select>
						<button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-white">
							<Filter className="w-4 h-4" />
							<span>Filtros</span>
						</button>
					</div>
				</div>
			</div>

			{/* Tests Table */}
			<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 dark:bg-gray-700">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Teste
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Projeto
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Prioridade
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Atualizado
								</th>
								<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Ações
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-200 dark:divide-gray-600">
							{filteredTests.map((test) => (
								<tr key={test.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
									<td className="px-6 py-4">
										<div>
											<div className="text-sm font-medium text-gray-900 dark:text-white">
												{test.title}
											</div>
											<div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
												{test.description}
											</div>
										</div>
									</td>
									<td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{test.project}</td>
									<td className="px-6 py-4">
										<span
											className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(test.priority)}`}
										>
											{test.priority}
										</span>
									</td>
									<td className="px-6 py-4">
										<span
											className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(test.status)}`}
										>
											{test.status}
										</span>
									</td>
									<td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
										{new Date(test.updatedAt).toLocaleDateString('pt-BR')}
									</td>
									<td className="px-6 py-4 text-right">
										<div className="flex items-center justify-end space-x-2">
											<button className="p-1 text-gray-400 hover:text-blue-600">
												<Eye className="w-4 h-4" />
											</button>
											<button className="p-1 text-gray-400 hover:text-green-600">
												<Edit className="w-4 h-4" />
											</button>
											<button className="p-1 text-gray-400 hover:text-red-600">
												<Trash2 className="w-4 h-4" />
											</button>
											<button className="p-1 text-gray-400 hover:text-gray-600">
												<MoreVertical className="w-4 h-4" />
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
};
