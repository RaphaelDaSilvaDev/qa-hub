import axios from 'axios';

const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
	headers: {
		'Content-Type': 'application/json',
	},
});

api.interceptors.request.use((config) => {
	const token_string = localStorage.getItem('qa-user');

	if (!token_string) {
		return config;
	}

	const token_parse = JSON.parse(token_string);

	if (token_parse.access_token) {
		config.headers.Authorization = `Bearer ${token_parse.access_token}`;
	}

	return config;
});

api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response && error.response.status == 401) {
			localStorage.removeItem('qa-user');
			window.location.href = '/login';

			return new Promise(() => {});
		}

		return Promise.reject(error);
	},
);

export default api;
