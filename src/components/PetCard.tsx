interface PetCardProps {
  pet: {
    id: number;
    nome: string;
    idade: number;
    especie?: string;
    raca?: string;
    foto?: {
      url: string;
    } | string;
  };
  onClick?: () => void;
}

export default function PetCard({ pet, onClick }: PetCardProps) {
  // Determinar URL da foto
  const getPhotoUrl = () => {
    if (typeof pet.foto === 'string') return pet.foto;
    if (pet.foto && typeof pet.foto === 'object' && pet.foto.url) return pet.foto.url;
    return null;
  };

  // Determinar espécie para exibição
  const getSpecies = () => {
    return pet.especie || pet.raca || 'Pet';
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer overflow-hidden border border-gray-200"
      onClick={onClick}
    >
      {/* Foto do Pet - Conforme edital */}
      <div className="relative h-48 bg-gray-50 overflow-hidden">
        {getPhotoUrl() ? (
          <img 
            src={getPhotoUrl()!} 
            alt={pet.nome}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback se imagem não carregar
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.parentElement!.innerHTML = `
                <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                  <div class="text-4xl text-gray-400">🐾</div>
                </div>
              `;
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <div className="text-4xl text-gray-400">🐾</div>
          </div>
        )}
      </div>

      {/* Informações do Pet - Conforme edital: nome, espécie, idade */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-lg mb-1 truncate">
          {pet.nome}
        </h3>
        <p className="text-sm text-gray-600">
          {getSpecies()}
        </p>
        <p className="text-sm text-gray-500">
          {pet.idade} {pet.idade === 1 ? 'ano' : 'anos'}
        </p>
      </div>
    </div>
  );
}