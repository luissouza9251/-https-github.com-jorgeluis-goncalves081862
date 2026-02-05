import api from '@/shared/services/api';
import { Tutor, Pet, PaginatedResponse } from './pets.service';

export interface TutorRequest {
  nome: string;
  email?: string;
  telefone: string;
  endereco?: string;
  cpf?: number;
}

export interface TutorWithPets extends Tutor {
  pets: Pet[];
}

// Tutores Service
export const tutoresService = {
  // GET /v1/tutores
  async getTutores(page = 0, size = 10, nome?: string): Promise<PaginatedResponse<Tutor>> {
    try {
      const params: any = { page, size };
      if (nome) params.nome = nome;
      
      const { data } = await api.get('/v1/tutores', { params });
      return data;
    } catch (error) {
      // Mock data para demonstração
      const mockTutores: Tutor[] = [
        {
          id: 1,
          nome: "João Silva",
          email: "joao@email.com",
          telefone: "(65) 99999-1234",
          endereco: "Rua das Flores, 123, Cuiabá - MT",
          cpf: 12345678901
        },
        {
          id: 2,
          nome: "Maria Santos",
          email: "maria@email.com",
          telefone: "(65) 99999-5678",
          endereco: "Av. Brasil, 456, Várzea Grande - MT",
          cpf: 98765432109
        }
      ];

      const filteredTutores = nome 
        ? mockTutores.filter(tutor => tutor.nome.toLowerCase().includes(nome.toLowerCase()))
        : mockTutores;
      
      return {
        content: filteredTutores,
        page,
        size,
        total: filteredTutores.length,
        pageCount: Math.ceil(filteredTutores.length / size)
      };
    }
  },

  // GET /v1/tutores/{id}
  async getTutorById(id: number): Promise<TutorWithPets> {
    try {
      const { data } = await api.get(`/v1/tutores/${id}`);
      return data;
    } catch (error) {
      // Mock response
      const mockTutor: TutorWithPets = {
        id,
        nome: "João Silva",
        email: "joao@email.com",
        telefone: "(65) 99999-1234",
        endereco: "Rua das Flores, 123, Cuiabá - MT",
        cpf: 12345678901,
        pets: []
      };
      return mockTutor;
    }
  },

  // POST /v1/tutores
  async createTutor(tutor: TutorRequest): Promise<Tutor> {
    try {
      const { data } = await api.post('/v1/tutores', tutor);
      return data;
    } catch (error) {
      const newTutor: Tutor = {
        id: Date.now(),
        ...tutor
      };
      return newTutor;
    }
  },

  // PUT /v1/tutores/{id}
  async updateTutor(id: number, tutor: TutorRequest): Promise<Tutor> {
    try {
      const { data } = await api.put(`/v1/tutores/${id}`, tutor);
      return data;
    } catch (error) {
      const updatedTutor: Tutor = {
        id,
        ...tutor
      };
      return updatedTutor;
    }
  },

  // DELETE /v1/tutores/{id}
  async deleteTutor(id: number): Promise<void> {
    try {
      await api.delete(`/v1/tutores/${id}`);
    } catch (error) {
      console.log('Tutor deletado (mock)');
    }
  },

  // POST /v1/tutores/{id}/fotos
  async uploadTutorPhoto(id: number, file: File): Promise<any> {
    try {
      const formData = new FormData();
      formData.append('foto', file);
      
      const { data } = await api.post(`/v1/tutores/${id}/fotos`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return data;
    } catch (error) {
      return { id: Date.now(), nome: file.name, url: URL.createObjectURL(file) };
    }
  },

  // POST /v1/tutores/{id}/pets/{petId}
  async linkPetToTutor(tutorId: number, petId: number): Promise<void> {
    try {
      await api.post(`/v1/tutores/${tutorId}/pets/${petId}`);
    } catch (error) {
      console.log('Pet vinculado ao tutor (mock)');
    }
  },

  // DELETE /v1/tutores/{id}/pets/{petId}
  async unlinkPetFromTutor(tutorId: number, petId: number): Promise<void> {
    try {
      await api.delete(`/v1/tutores/${tutorId}/pets/${petId}`);
    } catch (error) {
      console.log('Pet desvinculado do tutor (mock)');
    }
  }
};