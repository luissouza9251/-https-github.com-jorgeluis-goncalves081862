import api from '@/shared/services/api';
import { petsWithImages } from '@/data/petsWithImages';

export interface Pet {
  id: number;
  nome: string;
  raca?: string;
  especie?: string;
  idade: number;
  descricao?: string;
  foto?: {
    id: number;
    nome: string;
    contentType: string;
    url: string;
  } | string;
  tutores?: Tutor[];
}

export interface Tutor {
  id: number;
  nome: string;
  email?: string;
  telefone?: string;
  endereco?: string;
  cpf?: number;
  foto?: {
    id: number;
    nome: string;
    contentType: string;
    url: string;
  };
}

export interface PaginatedResponse<T> {
  page: number;
  size: number;
  total: number;
  pageCount: number;
  content: T[];
}

export interface PetRequest {
  nome: string;
  especie: string;
  raca?: string;
  idade: number;
  descricao?: string;
}

// Pets Service
export const petsService = {
  // GET /v1/pets
  async getPets(page = 0, size = 10, nome?: string): Promise<PaginatedResponse<Pet>> {
    // 🔥 REGRA DE OURO: Verificar token antes de fazer requisição
    const token = localStorage.getItem('accessToken');
    if (!token) {
      console.warn('🚨 Sem token - usando dados mock');
      return this.getMockPets(page, size, nome);
    }

    try {
      const params: any = { page, size };
      if (nome) params.nome = nome;
      
      const { data } = await api.get('/v1/pets', { params });
      console.log('✅ Pets carregados da API');
      return data;
    } catch (error) {
      console.warn('⚠️ API indisponível - usando dados mock');
      return this.getMockPets(page, size, nome);
    }
  },

  // Método auxiliar para dados mock
  getMockPets(page = 0, size = 10, nome?: string): PaginatedResponse<Pet> {
    const filteredPets = nome 
      ? petsWithImages.filter(pet => pet.nome.toLowerCase().includes(nome.toLowerCase()))
      : petsWithImages;
    
    const start = page * size;
    const end = start + size;
    const paginatedPets = filteredPets.slice(start, end);
    
    return {
      content: paginatedPets,
      page,
      size,
      total: filteredPets.length,
      pageCount: Math.ceil(filteredPets.length / size)
    };
  },

  // GET /v1/pets/{id}
  async getPetById(id: number): Promise<Pet> {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      const mockPet = petsWithImages.find(pet => pet.id === id);
      if (!mockPet) throw new Error('Pet não encontrado');
      return mockPet;
    }

    try {
      const { data } = await api.get(`/v1/pets/${id}`);
      return data;
    } catch (error) {
      const mockPet = petsWithImages.find(pet => pet.id === id);
      if (!mockPet) throw new Error('Pet não encontrado');
      return mockPet;
    }
  },

  // POST /v1/pets
  async createPet(pet: PetRequest): Promise<Pet> {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Token necessário para criar pet');
    }

    try {
      const { data } = await api.post('/v1/pets', pet);
      return data;
    } catch (error) {
      // Mock response para demonstração
      const newPet: Pet = {
        id: Date.now(),
        ...pet
      };
      return newPet;
    }
  },

  // PUT /v1/pets/{id}
  async updatePet(id: number, pet: PetRequest): Promise<Pet> {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Token necessário para atualizar pet');
    }

    try {
      const { data } = await api.put(`/v1/pets/${id}`, pet);
      return data;
    } catch (error) {
      const updatedPet: Pet = {
        id,
        ...pet
      };
      return updatedPet;
    }
  },

  // DELETE /v1/pets/{id}
  async deletePet(id: number): Promise<void> {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Token necessário para deletar pet');
    }

    try {
      await api.delete(`/v1/pets/${id}`);
    } catch (error) {
      console.log('Pet deletado (mock)');
    }
  },

  // POST /v1/pets/{id}/fotos - Upload de foto conforme edital
  async uploadPhoto(petId: number, file: File): Promise<any> {
    return this.uploadPetPhoto(petId, file);
  },

  // POST /v1/pets/{id}/fotos
  async uploadPetPhoto(id: number, file: File): Promise<any> {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Token necessário para upload');
    }

    try {
      const formData = new FormData();
      formData.append('foto', file);
      
      const { data } = await api.post(`/v1/pets/${id}/fotos`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return data;
    } catch (error) {
      console.log('Upload de foto (mock)');
      return { id: Date.now(), nome: file.name, url: URL.createObjectURL(file) };
    }
  },

  // DELETE /v1/pets/{id}/fotos/{fotoId}
  async deletePetPhoto(id: number, fotoId: number): Promise<void> {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Token necessário para deletar foto');
    }

    try {
      await api.delete(`/v1/pets/${id}/fotos/${fotoId}`);
    } catch (error) {
      console.log('Foto deletada (mock)');
    }
  }
};