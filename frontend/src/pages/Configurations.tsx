import React, { useState, useEffect } from 'react';
import { Save, RefreshCw, FileText, Settings } from 'lucide-react';

interface ConfigFile {
	filename: string;
	description: string;
	path: string;
}

export const Configurations: React.FC = () => {
	const [configFiles, setConfigFiles] = useState<ConfigFile[]>([]);
	const [selectedFile, setSelectedFile] = useState<string>('');
	const [config, setConfig] = useState<any>(null);
	const [loading, setLoading] = useState(false);
	const [saving, setSaving] = useState(false);
	const [message, setMessage] = useState('');

	// Carregar lista de arquivos de configuração
	const loadConfigFiles = async () => {
		setLoading(true);
		try {
			//   const response = await fetch('http://localhost:8000/config/files');
			//   const data = await response.json();
			//   setConfigFiles(data.config_files);
			//   if (data.config_files.length > 0 && !selectedFile) {
			//     setSelectedFile(data.config_files[0].filename);
			//   }
		} catch (error) {
			setMessage('Erro ao carregar arquivos de configuração');
		}
		setLoading(false);
	};

	// Carregar configuração específica
	const loadConfig = async (filename: string) => {
		setLoading(true);
		try {
			//   const response = await fetch(`http://localhost:8000/config/${filename}`);
			//   const data = await response.json();
			//   console.log('Config loaded:', data.config); // Debug
			//   setConfig(data.config);
		} catch (error) {
			setMessage('Erro ao carregar configurações');
		}
		setLoading(false);
	};

	// Salvar configurações
	const saveConfig = async () => {
		if (!config || !selectedFile) return;

		setSaving(true);
		try {
			//   const response = await fetch(`http://localhost:8000/config/${selectedFile}`, {
			//     method: 'PUT',
			//     headers: { 'Content-Type': 'application/json' },
			//     body: JSON.stringify(config)
			//   });
			//const data = await response.json();
			setMessage('Configurações salvas com sucesso!');
		} catch (error) {
			setMessage('Erro ao salvar configurações');
		}
		setSaving(false);
	};

	// Atualizar campo específico
	const updateField = (section: string, field: string, value: any) => {
		if (!config) return;

		setConfig((prev: any) => {
			if (!prev) return prev;
			const sectionData = prev[section] as Record<string, any>;
			return {
				...prev,
				[section]: {
					...sectionData,
					[field]: value,
				},
			};
		});
	};

	useEffect(() => {
		loadConfigFiles();
	}, []);

	useEffect(() => {
		if (selectedFile) {
			loadConfig(selectedFile);
		}
	}, [selectedFile]);

	if (loading && !configFiles.length) {
		return (
			<div className="flex items-center justify-center h-64">
				<div className="text-lg">Carregando arquivos de configuração...</div>
			</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-gray-900 dark:text-white">Configurações</h1>
					<p className="text-gray-600 dark:text-gray-400 mt-2">
						Gerencie as configurações dos testes de automação
					</p>
				</div>
				<div className="flex space-x-2">
					<button
						onClick={() => loadConfigFiles()}
						className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
					>
						<RefreshCw className="w-4 h-4" />
						<span>Recarregar</span>
					</button>
					<button
						onClick={saveConfig}
						disabled={saving || !selectedFile}
						className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors disabled:opacity-50"
					>
						<Save className="w-4 h-4" />
						<span>{saving ? 'Salvando...' : 'Salvar'}</span>
					</button>
				</div>
			</div>

			{message && (
				<div
					className={`p-4 rounded-lg ${
						message.includes('sucesso')
							? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
							: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
					}`}
				>
					{message}
				</div>
			)}

			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
				{/* Lista de arquivos */}
				<div className="lg:col-span-1">
					<div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
						<h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
							Arquivos de Configuração
						</h2>
						<div className="space-y-2">
							{configFiles.map((file) => (
								<button
									key={file.filename}
									onClick={() => setSelectedFile(file.filename)}
									className={`w-full text-left p-3 rounded-lg transition-colors ${
										selectedFile === file.filename
											? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700'
											: 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
									}`}
								>
									<div className="flex items-center space-x-2">
										<FileText className="w-4 h-4" />
										<div>
											<div className="font-medium">{file.filename}</div>
											<div className="text-sm opacity-75">{file.description}</div>
										</div>
									</div>
								</button>
							))}
						</div>
					</div>
				</div>

				{/* Editor de configuração */}
				<div className="lg:col-span-3">
					{selectedFile && config ? (
						<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
							<div className="flex items-center space-x-2 mb-6">
								<Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
								<h2 className="text-xl font-semibold text-gray-900 dark:text-white">{selectedFile}</h2>
							</div>

							{loading ? (
								<div className="text-center py-8">Carregando configurações...</div>
							) : (
								<div className="space-y-6">
									{Object.entries(config).map(([section, sectionData]) => (
										<div
											key={section}
											className="border border-gray-200 dark:border-gray-600 rounded-lg p-4"
										>
											<h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-white capitalize">
												{section.replace('_', ' ')}
											</h3>
											<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
												{Object.entries(sectionData as Record<string, any>).map(
													([field, value]) => (
														<div key={field}>
															<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 capitalize">
																{field.replace('_', ' ')}
															</label>
															{Array.isArray(value) ? (
																<div className="space-y-2">
																	{/* Input fixo para adicionar */}
																	<div className="flex space-x-2 mb-2">
																		<input
																			type="text"
																			placeholder="Digite um novo valor"
																			onKeyPress={(e) => {
																				if (e.key === 'Enter') {
																					const inputValue =
																						e.currentTarget.value;
																					if (
																						inputValue &&
																						/^\d+$/.test(inputValue)
																					) {
																						const newValue = [
																							...value,
																							parseInt(inputValue),
																						];
																						updateField(
																							section,
																							field,
																							newValue,
																						);
																						e.currentTarget.value = '';
																					}
																				}
																			}}
																			className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
																		/>
																		<button
																			onClick={(e) => {
																				const input = e.currentTarget
																					.previousElementSibling as HTMLInputElement;
																				const inputValue = input.value;
																				console.log(
																					'Valor atual do array:',
																					value,
																				);
																				console.log(
																					'Novo valor a adicionar:',
																					inputValue,
																				);
																				if (
																					inputValue &&
																					/^\d+$/.test(inputValue)
																				) {
																					const newValue = [
																						...value,
																						parseInt(inputValue),
																					];
																					console.log(
																						'Novo array:',
																						newValue,
																					);
																					updateField(
																						section,
																						field,
																						newValue,
																					);
																					input.value = '';
																				}
																			}}
																			className="px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
																		>
																			+
																		</button>
																	</div>

																	{/* Lista de valores existentes */}
																	<div className="flex flex-wrap gap-2">
																		{value.map((item, index) => (
																			<div
																				key={index}
																				className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-2 py-1"
																			>
																				<span className="text-sm">{item}</span>
																				<button
																					onClick={() => {
																						const newValue = value.filter(
																							(_, i) => i !== index,
																						);
																						updateField(
																							section,
																							field,
																							newValue,
																						);
																					}}
																					className="ml-1 text-red-500 hover:text-red-700 text-xs font-bold"
																				>
																					×
																				</button>
																			</div>
																		))}
																	</div>
																</div>
															) : typeof value === 'number' ? (
																<input
																	type="text"
																	value={value}
																	onChange={(e) => {
																		const inputValue = e.target.value;
																		// Aceitar apenas números
																		if (
																			inputValue === '' ||
																			/^\d+$/.test(inputValue)
																		) {
																			updateField(
																				section,
																				field,
																				inputValue === ''
																					? 0
																					: parseInt(inputValue),
																			);
																		}
																	}}
																	className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
																/>
															) : typeof value === 'string' ? (
																<input
																	type="text"
																	value={value}
																	onChange={(e) =>
																		updateField(section, field, e.target.value)
																	}
																	className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
																/>
															) : value === null ? (
																<input
																	type="text"
																	value=""
																	placeholder="Vazio (será preenchido aleatoriamente)"
																	onChange={(e) =>
																		updateField(section, field, e.target.value)
																	}
																	className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
																/>
															) : (
																<div className="text-sm text-gray-500 dark:text-gray-400">
																	{JSON.stringify(value)}
																</div>
															)}
														</div>
													),
												)}
											</div>
										</div>
									))}
								</div>
							)}
						</div>
					) : (
						<div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
							<div className="text-center text-gray-500 dark:text-gray-400">
								Selecione um arquivo de configuração para editar
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
