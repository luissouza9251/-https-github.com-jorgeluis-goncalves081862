import { Navigate } from 'react-router-dom';

export function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('accessToken');
  
  // 🔥 REGRA DE OURO: Só permite acesso se tiver token
  if (!token) {
    console.warn('🚨 Sem token - redirecionando para login');
    return <Navigate to="/login" replace />;
  }
  
  return children;
}