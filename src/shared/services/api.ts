import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pet-manager-api.geia.vip',
});

// Request interceptor para adicionar token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor MELHORADO - ZERO LOOPS
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // 🔥 EVITA LOOP: Só tenta refresh UMA VEZ e não em endpoints de auth
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/autenticacao/')
    ) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem('refreshToken');
      const accessToken = localStorage.getItem('accessToken');
      
      // 🔥 VALIDAÇÃO: Precisa ter ambos os tokens
      if (!refreshToken || !accessToken) {
        console.warn('🚨 Tokens inválidos - limpando e redirecionando');
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(error);
      }

      try {
        console.log('🔄 Tentando refresh do token...');
        
        // Criar nova instância para evitar interceptor
        const refreshResponse = await axios.put(
          'https://pet-manager-api.geia.vip/autenticacao/refresh',
          { refreshToken }
        );

        const newAccessToken = refreshResponse.data.access_token || refreshResponse.data.accessToken;
        const newRefreshToken = refreshResponse.data.refresh_token || refreshResponse.data.refreshToken;

        if (newAccessToken) {
          localStorage.setItem('accessToken', newAccessToken);
          if (newRefreshToken) {
            localStorage.setItem('refreshToken', newRefreshToken);
          }
          
          // Atualizar header da requisição original
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          
          console.log('✅ Token renovado com sucesso');
          return api(originalRequest);
        } else {
          throw new Error('Token não retornado pela API');
        }
        
      } catch (refreshError) {
        console.error('❌ Refresh falhou:', refreshError);
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;