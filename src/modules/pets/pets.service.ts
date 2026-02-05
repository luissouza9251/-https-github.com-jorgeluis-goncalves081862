import api from '@/shared/services/api';
import { mockPets } from '@/data/mockPets';

export async function getPets(page = 0, limit = 10) {
  try {
    const { data } = await api.get('/v1/pets', {
      params: { page, limit },
    });
    return data;
  } catch (error) {
    // Se a API falhar, retorna dados mock para demonstração
    console.warn('API indisponível, usando dados mock');
    return {
      content: mockPets,
      page: 0,
      size: mockPets.length,
      total: mockPets.length,
      pageCount: 1
    };
  }
}