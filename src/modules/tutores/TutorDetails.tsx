import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { tutoresService, Tutor } from '@/services/tutores.service';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function TutorDetails() {
  const { id } = useParams<{ id: string }>();
  const [tutor, setTutor] = useState<Tutor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadTutor(parseInt(id));
    }
  }, [id]);

  const loadTutor = async (tutorId: number) => {
    try {
      setLoading(true);
      const data = await tutoresService.getTutorById(tutorId);
      setTutor(data);
    } catch (err) {
      console.error('Erro ao carregar tutor:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!tutor) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-6xl mx-auto px-6 py-8">
          <p className="text-gray-600">Tutor não encontrado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            {tutor.nome}
          </h1>
          
          <div className="space-y-4">
            {tutor.email && (
              <div>
                <span className="font-semibold text-gray-700">Email:</span>
                <span className="ml-2 text-gray-600">{tutor.email}</span>
              </div>
            )}
            {tutor.telefone && (
              <div>
                <span className="font-semibold text-gray-700">Telefone:</span>
                <span className="ml-2 text-gray-600">{tutor.telefone}</span>
              </div>
            )}
            {tutor.endereco && (
              <div>
                <span className="font-semibold text-gray-700">Endereço:</span>
                <span className="ml-2 text-gray-600">{tutor.endereco}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}