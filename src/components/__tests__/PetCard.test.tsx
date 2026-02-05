import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import PetCard from '../PetCard';
import { Pet } from '@/services/pets.service';

const mockPet: Pet = {
  id: 1,
  nome: 'Rex',
  raca: 'Cachorro',
  idade: 3,
  foto: {
    id: 1,
    nome: 'rex.jpg',
    contentType: 'image/jpeg',
    url: 'https://example.com/rex.jpg'
  }
};

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('PetCard', () => {
  it('should render pet information correctly', () => {
    renderWithRouter(<PetCard pet={mockPet} />);
    
    expect(screen.getByText('Rex')).toBeInTheDocument();
    expect(screen.getByText('3 anos Cachorro')).toBeInTheDocument();
  });

  it('should render pet without photo', () => {
    const petWithoutPhoto = { ...mockPet, foto: undefined };
    renderWithRouter(<PetCard pet={petWithoutPhoto} />);
    
    expect(screen.getByText('Rex')).toBeInTheDocument();
  });

  it('should handle singular age correctly', () => {
    const youngPet = { ...mockPet, idade: 1 };
    renderWithRouter(<PetCard pet={youngPet} />);
    
    expect(screen.getByText('1 ano Cachorro')).toBeInTheDocument();
  });

  it('should create correct link to pet details', () => {
    renderWithRouter(<PetCard pet={mockPet} />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/pets/1');
  });
});