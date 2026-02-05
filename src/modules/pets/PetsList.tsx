import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { petsService, Pet } from '@/services/pets.service';
import Header from '@/components/Header';
import PetCard from '@/components/PetCard';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function PetsList() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const pageSize = 10; // Conforme edital: 10 por página

  useEffect(() => {
    loadPets();
  }, [currentPage, searchTerm]);

  const loadPets = async () => {
    try {
      setLoading(true);
      setError('');
      
      // GET /v1/pets conforme edital
      const response = await petsService.getPets(currentPage, pageSize, searchTerm || undefined);
      setPets(response.content || []);
      setTotalPages(response.pageCount || 0);
      setTotal(response.total || 0);
      
    } catch (err) {
      setError('Erro ao carregar pets');
      console.error('Erro:', err);
      
      // Fallback para dados mock em caso de erro
      setPets([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(0); // Reset para primeira página
    loadPets();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0); // Reset para primeira página
  };

  if (loading && pets.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f0f4f8' }}>
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Cabeçalho */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-700 mb-2">
            Cadastro de Pets
          </h1>
          <p className="text-gray-500 text-base">
            Registro público de pets do Estado de Mato Grosso
          </p>
        </div>

        {/* Barra de Busca - Conforme edital: busca por nome */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar por nome
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Digite o nome do pet..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <button 
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Buscar
            </button>

            <Link 
              to="/pets/novo"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              + Novo Pet
            </Link>
          </form>
        </div>

        {/* Exibir erro se houver */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Grid de Pets - Cards conforme edital */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : pets.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🐾</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum pet encontrado</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm ? 'Tente buscar com outros termos.' : 'Comece cadastrando seu primeiro pet.'}
            </p>
            <Link 
              to="/pets/novo"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Cadastrar Pet
            </Link>
          </div>
        ) : (
          <>            
            {/* Grid responsivo de cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
              {pets.map((pet) => (
                <PetCard 
                  key={pet.id} 
                  pet={pet} 
                  onClick={() => {
                    // Conforme edital: ao clicar no card, ir ao detalhamento
                    window.location.href = `/pets/${pet.id}`;
                  }}
                />
              ))}
            </div>

            {/* Paginação - Conforme edital: 10 por página */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 mb-8">
                <button 
                  onClick={() => handlePageChange(Math.max(0, currentPage - 1))}
                  disabled={currentPage === 0}
                  className="px-3 py-2 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i;
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-2 text-sm rounded ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:text-blue-600'
                      }`}
                    >
                      {page + 1}
                    </button>
                  );
                })}

                {totalPages > 5 && (
                  <>
                    <span className="px-2 text-gray-400">...</span>
                    <button
                      onClick={() => handlePageChange(totalPages - 1)}
                      className="px-3 py-2 text-sm text-gray-600 hover:text-blue-600"
                    >
                      {totalPages}
                    </button>
                  </>
                )}

                <button 
                  onClick={() => handlePageChange(Math.min(totalPages - 1, currentPage + 1))}
                  disabled={currentPage >= totalPages - 1}
                  className="px-3 py-2 text-sm text-gray-600 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Próximo
                </button>
              </div>
            )}

            {/* Informações da paginação */}
            <div className="text-center text-sm text-gray-600">
              Mostrando {pets.length} de {total} pets
              {searchTerm && ` para "${searchTerm}"`}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
