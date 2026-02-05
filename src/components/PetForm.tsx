import React, { useState } from 'react';

interface PetFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function PetForm({ onSubmit, onCancel }: PetFormProps) {
  const [formData, setFormData] = useState({
    nome: '',
    raca: '',
    idade: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      idade: parseInt(formData.idade) || 0
    });
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      marginTop: '20px'
    }}>
      <h3 style={{ margin: '0 0 20px 0', color: '#333' }}>Cadastro de Pet</h3>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', color: '#333', fontSize: '14px' }}>
            Nome do Pet
          </label>
          <input
            type="text"
            value={formData.nome}
            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid #dee2e6',
              borderRadius: '4px',
              fontSize: '14px'
            }}
            required
          />
        </div>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#333', fontSize: '14px' }}>
              Espécie
            </label>
            <select
              value={formData.raca}
              onChange={(e) => setFormData({ ...formData, raca: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              <option value="">Selecione...</option>
              <option value="Cachorro">Cachorro</option>
              <option value="Gato">Gato</option>
              <option value="Pássaro">Pássaro</option>
              <option value="Coelho">Coelho</option>
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#333', fontSize: '14px' }}>
              Idade
            </label>
            <select
              value={formData.idade}
              onChange={(e) => setFormData({ ...formData, idade: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              <option value="">Selecione...</option>
              {[...Array(20)].map((_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'ano' : 'anos'}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', color: '#333', fontSize: '14px' }}>
            Enviar Foto
          </label>
          <div style={{
            border: '2px dashed #dee2e6',
            borderRadius: '4px',
            padding: '20px',
            textAlign: 'center',
            color: '#6c757d',
            cursor: 'pointer'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>📁</div>
            <div style={{ fontSize: '14px' }}>Clique para selecionar ou arraste uma foto</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cancelar
          </button>
          <button
            type="submit"
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
}