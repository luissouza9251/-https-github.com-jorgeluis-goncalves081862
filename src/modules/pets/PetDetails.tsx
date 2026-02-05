import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { petsService, Pet } from '@/services/pets.service';
import { tutoresService, Tutor } from '@/services/tutores.service';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function PetDetails() {
  const { id } = useParams<{ id: string }>();
  const [pet, setPet] = useState<Pet | null>(null);
  const [tutor, setTutor] = useState<Tutor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      loadPetDetails(parseInt(id));
    }
  }, [id]);

  const loadPetDetails = async (petId: number) => {
    try {
      setLoading(true);
      setError('');
      
      // GET /v1/pets/{id} conforme edital
      const petData = await petsService.getPetById(petId);
      setPet(petData);

      // Se houver tutor, carregar dados do tutor conforme edital
      if (petData.tutores && petData.tutores.length > 0) {
        const tutorId = petData.tutores[0].id;
        try {
          // GET /v1/tutores/{id} conforme edital
          const tutorData = await tutoresService.getTutorById(tutorId);
          setTutor(tutorData);
        } catch (tutorError) {
          console.warn('Erro ao carregar tutor:', tutorError);
          // Usar dados básicos do tutor que vem com o pet
          setTutor(petData.tutores[0]);
        }
      }
      
    } catch (err) {
      setError('Erro ao carregar detalhes do pet');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !pet) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">😿</div>
            <h2 className="text-xl font-semibold text-red-800 mb-2">
              {error || 'Pet não encontrado'}
            </h2>
            <p className="text-red-600 mb-4">
              Não foi possível carregar os detalhes do pet.
            </p>
            <Link 
              to="/pets"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              ← Voltar para listagem
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Determinar URL da foto
  const getPhotoUrl = () => {
    if (typeof pet.foto === 'string') return pet.foto;
    if (pet.foto && typeof pet.foto === 'object' && pet.foto.url) return pet.foto.url;
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link 
            to="/pets"
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            ← Voltar para listagem
          </Link>
        </nav>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Foto do Pet */}
            <div className="lg:w-1/3">
              <div className="w-full h-80 bg-gray-100 rounded-lg overflow-hidden">
                {getPhotoUrl() ? (
                  <img 
                    src={getPhotoUrl()!} 
                    alt={pet.nome}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center text-6xl text-gray-300">
                          🐾
                        </div>
                      `;
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl text-gray-300">
                    🐾
                  </div>
                )}
              </div>
            </div>

            {/* Informações do Pet */}
            <div className="lg:w-2/3">
              {/* Dar destaque ao nome do pet - Conforme edital */}
              <h1 className="text-4xl font-bold text-blue-600 mb-6">
                {pet.nome}
              </h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Espécie</span>
                    <p className="text-lg text-gray-900">{pet.especie || 'Não informado'}</p>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Idade</span>
                    <p className="text-lg text-gray-900">
                      {pet.idade} {pet.idade === 1 ? 'ano' : 'anos'}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {pet.raca && (
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Raça</span>
                      <p className="text-lg text-gray-900">{pet.raca}</p>
                    </div>
                  )}
                  
                  {pet.descricao && (
                    <div>
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Descrição</span>
                      <p className="text-lg text-gray-900">{pet.descricao}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Dados do Tutor - Conforme edital */}
              {tutor && (
                <div className="border-t pt-6">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Dados do Tutor
                  </h2>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Nome</span>
                        <p className="text-lg text-gray-900 font-medium">{tutor.nome}</p>
                      </div>
                      
                      {tutor.telefone && (
                        <div>
                          <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Contato</span>
                          <p className="text-lg text-gray-900">{tutor.telefone}</p>
                        </div>
                      )}
                      
                      {tutor.email && (
                        <div>
                          <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Email</span>
                          <p className="text-lg text-gray-900">{tutor.email}</p>
                        </div>
                      )}
                      
                      {tutor.endereco && (
                        <div>
                          <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">Endereço</span>
                          <p className="text-lg text-gray-900">{tutor.endereco}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Ações */}
              <div className="flex gap-4 mt-8">
                <Link
                  to={`/pets/${pet.id}/editar`}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Editar Pet
                </Link>
                
                {tutor && (
                  <Link
                    to={`/tutores/${tutor.id}`}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    Ver Tutor
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}