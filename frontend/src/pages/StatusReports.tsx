import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, Clock, BarChart3, TrendingUp, Calendar, Download } from 'lucide-react';

interface StatusData {
	status: string;
	count: number;
	percentage: number;
	trend: 'up' | 'down' | 'stable';
	color: string;
	icon: any;
}

const statusData: StatusData[] = [
	{
		status: 'Aprovado',
		count: 1056,
		percentage: 68.2,
		trend: 'up',
		color: 'green',
		icon: CheckCircle,
	},
	{
		status: 'Reprovado',
		count: 234,
		percentage: 15.1,
		trend: 'down',
		color: 'red',
		icon: XCircle,
	},
	{
		status: 'Bloqueado',
		count: 156,
		percentage: 10.1,
		trend: 'stable',
		color: 'yellow',
		icon: AlertCircle,
	},
	{
		status: 'Pendente',
		count: 103,
		percentage: 6.6,
		trend: 'up',
		color: 'blue',
		icon: Clock,
	},
];

const recentTrends = [
	{ period: 'Esta Semana', passed: 145, failed: 23, blocked: 12, pending: 8 },
	{ period: 'Semana Passada', passed: 132, failed: 28, blocked: 15, pending: 12 },
	{ period: 'Há 2 Semanas', passed: 156, failed: 19, blocked: 10, pending: 6 },
	{ period: 'Há 3 Semanas', passed: 123, failed: 31, blocked: 18, pending: 14 },
];

export const StatusReports: React.FC = () => {
	const [selectedPeriod, setSelectedPeriod] = useState('30');

	const getTrendIcon = (trend: string) => {
		switch (trend) {
			case 'up':
				return <TrendingUp className="w-4 h-4 text-green-500" />;
			case 'down':
				return <TrendingUp className="w-4 h-4 text-red-500 transform rotate-180" />;
			default:
				return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
		}
	};

	const getColorClasses = (color: string) => {
		const classes = {
			green: {
				bg: 'bg-green-500',
				light: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
			},
			red: {
				bg: 'bg-red-500',
				light: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
			},
			yellow: {
				bg: 'bg-yellow-500',
				light: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
			},
			blue: {
				bg: 'bg-blue-500',
				light: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
			},
		};
		return classes[color as keyof typeof classes] || classes.blue;
	};

	const totalTests = statusData.reduce((sum, item) => sum + item.count, 0);

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Relatórios por Status</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">
						Análise detalhada da distribuição de status dos testes
					</p>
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

			{/* Status Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{statusData.map((item) => {
					const Icon = item.icon;
					const colors = getColorClasses(item.color);

					return (
						<div
							key={item.status}
							className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
						>
							<div className="flex items-center justify-between mb-4">
								<div className={`p-3 rounded-lg ${colors.bg}`}>
									<Icon className="w-6 h-6 text-white" />
								</div>
								{getTrendIcon(item.trend)}
							</div>
							<div>
								<p className="text-2xl font-bold text-gray-900 dark:text-white">{item.count}</p>
								<p className="text-sm font-medium text-gray-600 dark:text-gray-400">{item.status}</p>
								<p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
									{item.percentage}% do total
								</p>
							</div>
						</div>
					);
				})}
			</div>

			{/* Summary */}
			<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
				<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Resumo Geral</h3>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div className="text-center">
						<p className="text-3xl font-bold text-gray-900 dark:text-white">{totalTests}</p>
						<p className="text-sm text-gray-600 dark:text-gray-400">Total de Execuções</p>
					</div>
					<div className="text-center">
						<p className="text-3xl font-bold text-green-600 dark:text-green-400">
							{statusData[0].percentage}%
						</p>
						<p className="text-sm text-gray-600 dark:text-gray-400">Taxa de Aprovação</p>
					</div>
					<div className="text-center">
						<p className="text-3xl font-bold text-red-600 dark:text-red-400">{statusData[1].percentage}%</p>
						<p className="text-sm text-gray-600 dark:text-gray-400">Taxa de Reprovação</p>
					</div>
				</div>
			</div>

			{/* Trends Table */}
			<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
				<div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Tendências Semanais</h3>
				</div>
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 dark:bg-gray-700">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Período
								</th>
								<th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Aprovado
								</th>
								<th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Reprovado
								</th>
								<th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Bloqueado
								</th>
								<th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Pendente
								</th>
								<th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Total
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-200 dark:divide-gray-600">
							{recentTrends.map((trend, index) => {
								const total = trend.passed + trend.failed + trend.blocked + trend.pending;
								return (
									<tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
										<td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
											{trend.period}
										</td>
										<td className="px-6 py-4 text-center">
											<span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
												{trend.passed}
											</span>
										</td>
										<td className="px-6 py-4 text-center">
											<span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
												{trend.failed}
											</span>
										</td>
										<td className="px-6 py-4 text-center">
											<span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
												{trend.blocked}
											</span>
										</td>
										<td className="px-6 py-4 text-center">
											<span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
												{trend.pending}
											</span>
										</td>
										<td className="px-6 py-4 text-center text-sm font-medium text-gray-900 dark:text-white">
											{total}
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</div>

			{/* Charts placeholder */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						Distribuição por Status
					</h3>
					<div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
						<div className="text-center">
							<BarChart3 className="w-12 h-12 mx-auto mb-2" />
							<p>Gráfico de pizza será implementado</p>
						</div>
					</div>
				</div>

				<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
						Evolução ao Longo do Tempo
					</h3>
					<div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
						<div className="text-center">
							<TrendingUp className="w-12 h-12 mx-auto mb-2" />
							<p>Gráfico de linha será implementado</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
