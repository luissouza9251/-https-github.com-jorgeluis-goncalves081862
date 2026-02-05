import { useEffect, useState } from 'react';
import { tutoresService, Tutor } from '@/services/tutores.service';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function TutorsList() {
  const [tutores, setTutores] = useState<Tutor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTutores();
  }, []);

  const loadTutores = async () => {
    try {
      setLoading(true);
      const response = await tutoresService.getTutores();
      setTutores(response.content || []);
    } catch (err) {
      console.error('Erro ao carregar tutores:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tutores
          </h1>
          <p className="text-gray-600">
            Gerencie os tutores cadastrados no sistema.
          </p>
        </div>

        <div className="grid gap-6">
          {tutores.map((tutor) => (
            <div key={tutor.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {tutor.nome}
              </h3>
              {tutor.email && (
                <p className="text-gray-600 mb-1">Email: {tutor.email}</p>
              )}
              {tutor.telefone && (
                <p className="text-gray-600 mb-1">Telefone: {tutor.telefone}</p>
              )}
              {tutor.endereco && (
                <p className="text-gray-600">Endereço: {tutor.endereco}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}