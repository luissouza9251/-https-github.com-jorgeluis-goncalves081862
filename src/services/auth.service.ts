import api from '@/shared/services/api';

export interface AuthRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
}

export const authService = {
  // POST /autenticacao/login
  async login(credentials: AuthRequest): Promise<AuthResponse> {
    const { data } = await api.post('/autenticacao/login', credentials);
    
    // Salvar tokens no localStorage
    localStorage.setItem('accessToken', data.access_token);
    localStorage.setItem('refreshToken', data.refresh_token);
    localStorage.setItem('tokenExpiry', String(Date.now() + (data.expires_in * 1000)));
    
    return data;
  },

  // PUT /autenticacao/refresh
  async refreshToken(): Promise<AuthResponse> {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const { data } = await api.put('/autenticacao/refresh', {}, {
        headers: {
          Authorization: `Bearer ${refreshToken}`
        }
      });

      // Atualizar tokens
      localStorage.setItem('accessToken', data.access_token);
      localStorage.setItem('refreshToken', data.refresh_token);
      localStorage.setItem('tokenExpiry', String(Date.now() + (data.expires_in * 1000)));

      return data;
    } catch (error) {
      // Se refresh falhar, limpar tokens e redirecionar para login
      this.logout();
      window.location.href = '/login';
      throw error;
    }
  },

  // Logout
  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('tokenExpiry');
  },

  // Verificar se está autenticado
  isAuthenticated(): boolean {
    const token = localStorage.getItem('accessToken');
    const expiry = localStorage.getItem('tokenExpiry');
    
    if (!token || !expiry) return false;
    
    return Date.now() < parseInt(expiry);
  },

  // Verificar se token está próximo do vencimento
  isTokenExpiringSoon(): boolean {
    const expiry = localStorage.getItem('tokenExpiry');
    if (!expiry) return false;
    
    const expiryTime = parseInt(expiry);
    const now = Date.now();
    const fiveMinutes = 5 * 60 * 1000; // 5 minutos em ms
    
    return (expiryTime - now) < fiveMinutes;
  }
};