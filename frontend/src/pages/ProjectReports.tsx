import React, { useState } from 'react';
import { BarChart3, TrendingUp, TrendingDown, FolderOpen, Calendar, Download } from 'lucide-react';
import { Project } from '../types';

const mockProjects: Project[] = [
	{
		id: '1',
		name: 'E-commerce Platform',
		description: 'Main e-commerce website and mobile app',
		status: 'Active',
		testsCount: 156,
		passRate: 87.5,
	},
	{
		id: '2',
		name: 'User Management',
		description: 'Authentication and user profile management system',
		status: 'Active',
		testsCount: 89,
		passRate: 92.1,
	},
	{
		id: '3',
		name: 'Payment Gateway',
		description: 'Payment processing and billing system',
		status: 'Active',
		testsCount: 234,
		passRate: 79.8,
	},
	{
		id: '4',
		name: 'Mobile App V2',
		description: 'New version of the mobile application',
		status: 'Inactive',
		testsCount: 67,
		passRate: 95.5,
	},
];

export const ProjectReports: React.FC = () => {
	const [projects] = useState<Project[]>(mockProjects);
	const [selectedPeriod, setSelectedPeriod] = useState('30');

	const getStatusColor = (status: string) => {
		switch (status) {
			case 'Active':
				return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
			case 'Inactive':
				return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
			case 'Completed':
				return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
			default:
				return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
		}
	};

	const getPassRateColor = (rate: number) => {
		if (rate >= 90) return 'text-green-600 dark:text-green-400';
		if (rate >= 80) return 'text-yellow-600 dark:text-yellow-400';
		return 'text-red-600 dark:text-red-400';
	};

	const getTrendIcon = (rate: number) => {
		if (rate >= 85) return <TrendingUp className="w-4 h-4 text-green-500" />;
		return <TrendingDown className="w-4 h-4 text-red-500" />;
	};

	const totalTests = projects.reduce((sum, project) => sum + project.testsCount, 0);
	const averagePassRate = projects.reduce((sum, project) => sum + project.passRate, 0) / projects.length;

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Relatórios por Projeto</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">Análise detalhada do desempenho por projeto</p>
				</div>
				<div className="flex items-center space-x-4 mt-4 sm:mt-0">
					<select
						value={selectedPeriod}
						onChange={(e) => setSelectedPeriod(e.target.value)}
						className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
					>
						<option value="7">Últimos 7 dias</option>
						<option value="30">Últimos 30 dias</option>
						<option value="90">Últimos 90 dias</option>
					</select>
					<button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
						<Download className="w-4 h-4" />
						<span>Exportar</span>
					</button>
				</div>
			</div>

			{/* Summary Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total de Projetos</p>
							<p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{projects.length}</p>
						</div>
						<div className="p-3 rounded-lg bg-blue-500">
							<FolderOpen className="w-6 h-6 text-white" />
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total de Testes</p>
							<p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{totalTests}</p>
						</div>
						<div className="p-3 rounded-lg bg-green-500">
							<BarChart3 className="w-6 h-6 text-white" />
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm font-medium text-gray-600 dark:text-gray-400">
								Taxa Média de Aprovação
							</p>
							<p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
								{averagePassRate.toFixed(1)}%
							</p>
						</div>
						<div className="p-3 rounded-lg bg-purple-500">
							<TrendingUp className="w-6 h-6 text-white" />
						</div>
					</div>
				</div>
			</div>

			{/* Projects Table */}
			<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
				<div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Detalhamento por Projeto</h3>
				</div>
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 dark:bg-gray-700">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Projeto
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Status
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Total de Testes
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Taxa de Aprovação
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Tendência
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-200 dark:divide-gray-600">
							{projects.map((project) => (
								<tr key={project.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
									<td className="px-6 py-4">
										<div>
											<div className="text-sm font-medium text-gray-900 dark:text-white">
												{project.name}
											</div>
											<div className="text-sm text-gray-500 dark:text-gray-400">
												{project.description}
											</div>
										</div>
									</td>
									<td className="px-6 py-4">
										<span
											className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(project.status)}`}
										>
											{project.status}
										</span>
									</td>
									<td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
										{project.testsCount}
									</td>
									<td className="px-6 py-4">
										<div className="flex items-center space-x-2">
											<span
												className={`text-sm font-medium ${getPassRateColor(project.passRate)}`}
											>
												{project.passRate}%
											</span>
											<div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
												<div
													className="bg-blue-500 h-2 rounded-full"
													style={{ width: `${project.passRate}%` }}
												/>
											</div>
										</div>
									</td>
									<td className="px-6 py-4">{getTrendIcon(project.passRate)}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* Charts placeholder */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						Evolução dos Testes por Projeto
					</h3>
					<div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
						<div className="text-center">
							<BarChart3 className="w-12 h-12 mx-auto mb-2" />
							<p>Gráfico será implementado com biblioteca de charts</p>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						Distribuição de Testes por Status
					</h3>
					<div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
						<div className="text-center">
							<BarChart3 className="w-12 h-12 mx-auto mb-2" />
							<p>Gráfico de pizza será implementado</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
