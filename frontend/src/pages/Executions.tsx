import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';

// Tipo para os testes vindos do backend
interface TestFile {
	path: string;
	name: string;
}

export const Executions: React.FC = () => {
	const [testFiles, setTestFiles] = useState<TestFile[]>([]);
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState<{ stdout: string; stderr: string; returncode: number } | null>(null);
	const [selectedTest, setSelectedTest] = useState<string | null>(null);
	const [searchTerm, setSearchTerm] = useState('');

	// Buscar lista de testes ao carregar
	//   useEffect(() => {
	//     fetch('http://localhost:8000/list-tests')
	//       .then(res => res.json())
	//       .then(data => setTestFiles(data.test_files));
	//   }, []);

	// Função para executar teste
	const handleRunTest = async (filename: string) => {
		setLoading(true);
		setSelectedTest(filename);
		setResult(null);
		try {
			//   const response = await fetch('http://localhost:8000/run-test/', {
			//     method: 'POST',
			//     headers: { 'Content-Type': 'application/json' },
			//     body: JSON.stringify({ filename })
			//   });
			//   const data = await response.json();
			//   setResult(data);
		} catch (err) {
			setResult({ stdout: '', stderr: 'Erro ao executar teste', returncode: -1 });
		}
		setLoading(false);
	};

	// Filtrar testes por nome
	const filteredTestFiles = testFiles.filter((test) => test.name.toLowerCase().includes(searchTerm.toLowerCase()));

	const friendlyNames: Record<string, string> = {
		'ADM/cadastroNovoProfissional.robot': 'Cadastro de Novo Profissional',
		'ADM/cadastroUsuarioSus.robot': 'Cadastro de Usuário SUS',
		'FARMACIA/atendimentoDispensario.robot': 'Atendimento Dispensário',
		'IMUNIZACAO/PNI/registroAnterior.robot': 'Registro Anterior (Imunização)',
		'IMUNIZACAO/PNI/registroVacina.robot': 'Registro de Vacina',
		// Adicione outros conforme necessário
	};

	return (
		<div className="space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Execuções de Teste</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">
						Acompanhe todas as execuções de teste realizadas
					</p>
				</div>
			</div>

			{/* Tabela de Testes */}
			<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 dark:bg-gray-700">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Nome do Teste
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Caminho
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
									Ação
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-200 dark:divide-gray-600">
							{filteredTestFiles.map((test) => (
								<tr key={test.path} className="hover:bg-gray-50 dark:hover:bg-gray-700">
									<td className="px-6 py-4 dark:text-white">
										{friendlyNames[test.path] || test.name}
									</td>
									<td className="px-6 py-4 dark:text-white">{test.path}</td>
									<td className="px-6 py-4">
										<button
											className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
											onClick={() => handleRunTest(test.path)}
											disabled={loading && selectedTest === test.path}
										>
											<Play className="w-4 h-4" />
											<span>
												{loading && selectedTest === test.path ? 'Executando...' : 'Executar'}
											</span>
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* Exibir resultado da execução */}
			{result && (
				<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
					<div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
						<h2 className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
							Resultado da Execução
						</h2>
						<div className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
							<strong>Status da Execução:</strong> {result.returncode}
						</div>
						<div className="mb-2">
							<pre className="bg-gray-100 dark:bg-gray-900 p-2 rounded overflow-x-auto max-h-60 text-sm text-gray-800 dark:text-gray-100 whitespace-pre-wrap">
								{result.stdout}
							</pre>
						</div>
						<strong className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
							Mensagens de Erro:
						</strong>
						<div className="mb-2">
							<pre className="bg-gray-100 dark:bg-gray-900 p-2 rounded overflow-x-auto max-h-60 text-sm text-red-700 dark:text-red-400 whitespace-pre-wrap">
								{result.stderr}
							</pre>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};
