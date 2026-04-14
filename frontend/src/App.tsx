import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Tests } from './pages/Tests';
import { CreateTest } from './pages/CreateTest';
import { Executions } from './pages/Executions';
import { ProjectReports } from './pages/ProjectReports';
import { StatusReports } from './pages/StatusReports';
import { Profile } from './pages/Profile';
import { Preferences } from './pages/Preferences';
import { Configurations } from './pages/Configurations';
import { Login } from './pages/Login';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useTheme } from './hooks/useTheme';

function App() {
	const { theme } = useTheme();

	useEffect(() => {
		// Garante que o tema seja aplicado no elemento raiz
		document.documentElement.className = theme;
	}, [theme]);

	return (
		<Router>
			<Routes>
				{/* Rota de Login */}
				<Route path="/login" element={<Login />} />

				{/* Rotas Protegidas */}
				<Route
					path="/"
					element={
						<ProtectedRoute>
							<MainLayout />
						</ProtectedRoute>
					}
				>
					<Route index element={<Navigate to="/dashboard" replace />} />
					<Route path="/dashboard" element={<Dashboard />} />
					<Route path="/tests" element={<Tests />} />
					<Route path="/tests/create" element={<CreateTest />} />
					<Route path="/executions" element={<Executions />} />
					<Route path="/reports/project" element={<ProjectReports />} />
					<Route path="/reports/status" element={<StatusReports />} />
					<Route path="/settings/profile" element={<Profile />} />
					<Route path="/settings/preferences" element={<Preferences />} />
					<Route path="/settings/configurations" element={<Configurations />} />
				</Route>

				{/* Rota de fallback */}
				<Route path="*" element={<Navigate to="/login" replace />} />
			</Routes>
		</Router>
	);
}

export default App;
