import React from 'react';

interface PetDetailsProps {
  pet: {
    id: number;
    nome: string;
    idade: number;
    raca?: string;
    foto?: {
      url: string;
    };
    tutores?: Array<{
      id: number;
      nome: string;
      email?: string;
      telefone?: string;
      endereco?: string;
    }>;
  };
  onClose: () => void;
}

export default function PetDetails({ pet, onClose }: PetDetailsProps) {
  const tutor = pet.tutores?.[0];

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      marginTop: '20px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h3 style={{ margin: 0, color: '#333' }}>Detalhes do Pet</h3>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            color: '#6c757d'
          }}
        >
          ×
        </button>
      </div>

      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{
          width: '150px',
          height: '150px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}>
          {pet.foto?.url ? (
            <img 
              src={pet.foto.url} 
              alt={pet.nome}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          ) : (
            <div style={{ fontSize: '64px', color: '#dee2e6' }}>🐾</div>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <h2 style={{ margin: '0 0 20px 0', color: '#007bff' }}>{pet.nome}</h2>
          
          <div style={{ marginBottom: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ color: '#007bff', marginRight: '8px' }}>🐾</span>
              <span style={{ color: '#6c757d' }}>{pet.raca || 'Raça não informada'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ color: '#007bff', marginRight: '8px' }}>🐾</span>
              <span style={{ color: '#6c757d' }}>{pet.idade} {pet.idade === 1 ? 'ano' : 'anos'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ color: '#007bff', marginRight: '8px' }}>🐾</span>
              <span style={{ color: '#6c757d' }}>Tutor Alemão</span>
            </div>
          </div>
        </div>

        {tutor && (
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '15px',
            borderRadius: '8px',
            minWidth: '200px'
          }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>Tutor</h4>
            <div style={{ marginBottom: '8px' }}>
              <strong style={{ color: '#333' }}>{tutor.nome}</strong>
            </div>
            {tutor.telefone && (
              <div style={{ fontSize: '14px', color: '#6c757d', marginBottom: '4px' }}>
                📞 {tutor.telefone}
              </div>
            )}
            {tutor.email && (
              <div style={{ fontSize: '14px', color: '#6c757d', marginBottom: '4px' }}>
                ✉️ {tutor.email}
              </div>
            )}
            {tutor.endereco && (
              <div style={{ fontSize: '14px', color: '#6c757d', marginBottom: '10px' }}>
                📍 {tutor.endereco}
              </div>
            )}
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <button style={{
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '4px',
                fontSize: '12px',
                cursor: 'pointer'
              }}>
                Editar
              </button>
              <button style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '4px',
                fontSize: '12px',
                cursor: 'pointer'
              }}>
                Excluir
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}