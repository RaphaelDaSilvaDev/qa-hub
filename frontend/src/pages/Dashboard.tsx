import React, { useState } from 'react';
import { BarChart3, TestTube, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

const recentExecutions = [
	{ id: 1, test: 'Login Functionality Test', status: 'Passed', executor: 'John Doe', time: '10:30 AM' },
	{ id: 2, test: 'Payment Process Test', status: 'Failed', executor: 'Jane Smith', time: '10:15 AM' },
	{ id: 3, test: 'Registration Form Test', status: 'Passed', executor: 'Mike Johnson', time: '09:45 AM' },
	{ id: 4, test: 'Product Search Test', status: 'Blocked', executor: 'Sarah Wilson', time: '09:30 AM' },
];

export const Dashboard: React.FC = () => {
	const [stats, setStats] = useState([
		{ title: 'Total de Execuções', value: '-', icon: TestTube, color: 'blue' },
		{ title: 'Execuções Hoje', value: '-', icon: Clock, color: 'yellow' },
		{ title: 'Execuções Aprovados', value: '-', icon: CheckCircle, color: 'green' },
		{ title: 'Execuções Reprovados', value: '-', icon: XCircle, color: 'red' },
	]);

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
				<p className="text-gray-600 dark:text-gray-400 mt-2">Visão geral das atividades de QA</p>
			</div>

			{/* Stats Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{stats.map((stat, index) => {
					const Icon = stat.icon;
					const colorClasses = {
						blue: 'bg-blue-500',
						yellow: 'bg-yellow-500',
						green: 'bg-green-500',
						red: 'bg-red-500',
					};

					return (
						<div
							key={index}
							className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
						>
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
									<p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
										{stat.value}
									</p>
								</div>
								<div
									className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}
								>
									<Icon className="w-6 h-6 text-white" />
								</div>
							</div>
						</div>
					);
				})}
			</div>

			{/* Recent Activity */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Recent Executions */}
				<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<div className="p-6 border-b border-gray-200 dark:border-gray-700">
						<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Execuções Recentes</h3>
					</div>
					<div className="p-6">
						<div className="space-y-4">
							{recentExecutions.map((execution) => (
								<div key={execution.id} className="flex items-center space-x-4">
									<div className="flex-shrink-0">
										{execution.status === 'Passed' && (
											<CheckCircle className="w-5 h-5 text-green-500" />
										)}
										{execution.status === 'Failed' && <XCircle className="w-5 h-5 text-red-500" />}
										{execution.status === 'Blocked' && (
											<AlertCircle className="w-5 h-5 text-yellow-500" />
										)}
									</div>
									<div className="flex-1 min-w-0">
										<p className="text-sm font-medium text-gray-900 dark:text-white truncate">
											{execution.test}
										</p>
										<p className="text-sm text-gray-500 dark:text-gray-400">
											{execution.executor} • {execution.time}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Quick Actions */}
				<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
					<div className="p-6 border-b border-gray-200 dark:border-gray-700">
						<h3 className="text-lg font-semibold text-gray-900 dark:text-white">Ações Rápidas</h3>
					</div>
					<div className="p-6">
						<div className="space-y-3">
							<button className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
								<TestTube className="w-5 h-5 text-blue-500" />
								<span className="text-gray-900 dark:text-white">Criar Novo Teste</span>
							</button>
							<button className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
								<BarChart3 className="w-5 h-5 text-green-500" />
								<span className="text-gray-900 dark:text-white">Ver Relatórios</span>
							</button>
							<button className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
								<Clock className="w-5 h-5 text-yellow-500" />
								<span className="text-gray-900 dark:text-white">Executar Testes</span>
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
