import { Link, useLocation } from 'react-router-dom';
import { authService } from '@/services/auth.service';

interface HeaderProps {
  userName?: string;
}

export default function Header({ userName = "Bem vindo, Usuário" }: HeaderProps) {
  const location = useLocation();

  function handleLogout() {
    authService.logout();
    window.location.href = '/login';
  }

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo e Navegação */}
          <div className="flex items-center space-x-8">
            <Link to="/pets" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white text-sm font-bold">🐾</span>
              </div>
              <span className="text-xl font-bold text-blue-600">Pet</span>
              <span className="text-xl font-bold text-gray-600">Manager</span>
              <span className="text-xl font-bold text-blue-600">MT</span>
            </Link>
            
            <nav className="flex space-x-8">
              <Link
                to="/pets"
                className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                  isActive('/pets')
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Pets
                {isActive('/pets') && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                )}
              </Link>
              <Link
                to="/tutores"
                className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                  isActive('/tutores')
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Tutores
                {isActive('/tutores') && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                )}
              </Link>
              <Link
                to="/cadastro"
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                Cadastro
              </Link>
            </nav>
          </div>

          {/* Perfil do Usuário */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
            <span className="text-sm text-gray-700">{userName}</span>
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-gray-600 transition-colors ml-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}