import axios from 'axios';
import { store } from '../app/store'; // Importe a store do Redux
import { loginSuccess, logout } from '../features/auth/authSlice'; // Importe as actions

// Crie a instância do Axios
const api = axios.create({
  baseURL: 'http://localhost:8000', // Sua URL de backend
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// ===================================================================
// Interceptor de Requisição (BÔNUS)
// Adiciona o token a CADA requisição automaticamente
// ===================================================================
api.interceptors.request.use(
  (config) => {
    // Pega o token do estado do Redux (fonte única da verdade)
    const token = store.getState().auth.token;
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// ===================================================================
// Interceptor de Resposta (O que você enviou, mas ajustado)
// Lida com a expiração do token e tenta renová-lo
// ===================================================================
api.interceptors.response.use(
  // 1. Para respostas bem-sucedidas, não faz nada, apenas as repassa.
  (response) => response,

  // 2. Para respostas com erro, a lógica começa.
  async (error) => {
    const originalRequest = error.config;

    // Condições para tentar a renovação:
    // - O erro é 401 (Não Autorizado).
    // - A requisição original ainda não foi tentada novamente (_retry não está setado).
    // - A URL que falhou NÃO é a de login ou a de refresh (evitar loop).
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes('/api/auth/login') && // Ajuste para o seu endpoint real de login
      !originalRequest.url.includes('/api/auth/refresh') // Ajuste para o seu endpoint real de refresh
    ) {
      originalRequest._retry = true; // Marca para não tentar de novo em caso de falha

      try {
        // Pega o token ATUAL (que acabou de expirar) do estado do Redux.
        // O backend usará este token expirado para verificar sua identidade
        // e se um novo token pode ser emitido.
        const currentToken = store.getState().auth.token;

        // Faz a chamada para o endpoint de refresh
        const response = await api.post(
          '/api/auth/refresh', // <-- Endpoint de refresh do seu backend
          {}, // O corpo pode ser vazio, dependendo da sua API
          {
            headers: {
              // Envia o token expirado para validação
              Authorization: `Bearer ${currentToken}`,
            },
          }
        );

        // Supondo que a resposta do refresh seja { token: 'novo_token', user: {...} }
        const newToken = response.data.token;
        const user = response.data.user;

        // 1. Atualiza o Redux e o localStorage com os novos dados
        // A nossa action 'loginSuccess' já faz os dois!
        store.dispatch(loginSuccess({ user, token: newToken }));
        
        // 2. Atualiza o cabeçalho da requisição ORIGINAL que falhou
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        // 3. Reenvia a requisição original, agora com o token válido
        return api(originalRequest);

      } catch (refreshError) {
        // Se a renovação falhar (ex: refresh token também expirou)
        // 1. Desloga o usuário
        store.dispatch(logout());

        // 2. Redireciona para a página de login (opcional, mas recomendado)
        // A lógica de PrivateRoute já fará isso, mas forçar aqui é mais seguro.
        window.location.href = '/';

        // 3. Rejeita a promessa para que o erro final seja tratado
        return Promise.reject(refreshError);
      }
    }

    // Para qualquer outro erro (500, 404, etc.), apenas o rejeita
    return Promise.reject(error);
  }
);

export default api;