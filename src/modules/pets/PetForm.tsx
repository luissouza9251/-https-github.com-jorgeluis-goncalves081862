import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { petsService } from '@/services/pets.service';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';

interface PetFormData {
  nome: string;
  especie: string;
  idade: number;
  raca: string;
  descricao?: string;
}

export default function PetForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  
  const [formData, setFormData] = useState<PetFormData>({
    nome: '',
    especie: '',
    idade: 1,
    raca: '',
    descricao: ''
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  useEffect(() => {
    if (isEditing && id) {
      loadPet(parseInt(id));
    }
  }, [id, isEditing]);

  const loadPet = async (petId: number) => {
    try {
      setLoading(true);
      const pet = await petsService.getPetById(petId);
      setFormData({
        nome: pet.nome || '',
        especie: pet.especie || '',
        idade: pet.idade || 1,
        raca: pet.raca || '',
        descricao: pet.descricao || ''
      });
      
      // Definir preview da foto existente
      if (pet.foto) {
        const photoUrl = typeof pet.foto === 'string' ? pet.foto : pet.foto.url;
        setPreviewUrl(photoUrl);
      }
      
    } catch (err) {
      setError('Erro ao carregar pet');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nome.trim()) {
      setError('Nome é obrigatório');
      return;
    }

    if (!formData.especie.trim()) {
      setError('Espécie é obrigatória');
      return;
    }

    try {
      setSaving(true);
      setError('');
      
      let petId: number;
      
      if (isEditing && id) {
        // PUT /v1/pets/{id} conforme edital
        await petsService.updatePet(parseInt(id), formData);
        petId = parseInt(id);
      } else {
        // POST /v1/pets conforme edital
        const newPet = await petsService.createPet(formData);
        petId = newPet.id;
      }
      
      // Upload de foto se selecionada - POST /v1/pets/{id}/fotos conforme edital
      if (selectedFile && petId) {
        try {
          setUploadingPhoto(true);
          await petsService.uploadPhoto(petId, selectedFile);
        } catch (photoError) {
          console.warn('Erro ao fazer upload da foto:', photoError);
          // Não bloquear o salvamento por erro na foto
        } finally {
          setUploadingPhoto(false);
        }
      }
      
      navigate('/pets');
      
    } catch (err) {
      setError('Erro ao salvar pet');
      console.error('Erro:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'idade' ? parseInt(value) || 1 : value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tipo de arquivo
      if (!file.type.startsWith('image/')) {
        setError('Por favor, selecione apenas arquivos de imagem');
        return;
      }
      
      // Validar tamanho (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setError('Arquivo muito grande. Máximo 5MB');
        return;
      }
      
      setSelectedFile(file);
      
      // Criar preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-2xl mx-auto px-6 py-8">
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
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            {isEditing ? 'Editar Pet' : 'Cadastrar Novo Pet'}
          </h1>
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nome - Conforme edital */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome do Pet *
              </label>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Digite o nome do pet"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Espécie - Conforme edital */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Espécie *
                </label>
                <select
                  name="especie"
                  value={formData.especie}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="">Selecione a espécie</option>
                  <option value="Cachorro">Cachorro</option>
                  <option value="Gato">Gato</option>
                  <option value="Pássaro">Pássaro</option>
                  <option value="Coelho">Coelho</option>
                  <option value="Peixe">Peixe</option>
                  <option value="Hamster">Hamster</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>

              {/* Idade - Conforme edital */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Idade (anos) *
                </label>
                <input
                  type="number"
                  name="idade"
                  value={formData.idade}
                  onChange={handleChange}
                  min="0"
                  max="30"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Raça - Conforme edital */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Raça
              </label>
              <input
                type="text"
                name="raca"
                value={formData.raca}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Labrador, Persa, Canário..."
              />
            </div>

            {/* Descrição adicional */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição
              </label>
              <textarea
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Descreva características especiais do pet..."
              />
            </div>

            {/* Upload de foto - POST /v1/pets/{id}/fotos conforme edital */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Foto do Pet
              </label>
              
              {previewUrl && (
                <div className="mb-4">
                  <img 
                    src={previewUrl} 
                    alt="Preview" 
                    className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                  />
                </div>
              )}
              
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-sm text-gray-500 mt-1">
                Formatos aceitos: JPG, PNG, GIF. Máximo 5MB.
              </p>
            </div>

            {/* Botões */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={saving || uploadingPhoto}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {saving ? 'Salvando...' : uploadingPhoto ? 'Enviando foto...' : (isEditing ? 'Atualizar Pet' : 'Cadastrar Pet')}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/pets')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}