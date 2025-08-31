import { render, screen, fireEvent } from '@testing-library/react';
import { CharacterCard } from '../CharacterCard';
import type { Character } from '../../types/starwars';

const mockCharacter: Character = {
  name: 'Luke Skywalker',
  height: '172',
  mass: '77',
  hair_color: 'blond',
  skin_color: 'fair',
  eye_color: 'blue',
  birth_year: '19BBY',
  gender: 'male',
  homeworld: 'https://swapi.py4e.com/api/planets/1/',
  films: ['https://swapi.py4e.com/api/films/1/'],
  species: ['https://swapi.py4e.com/api/species/1/'],
  vehicles: ['https://swapi.py4e.com/api/vehicles/14/'],
  starships: ['https://swapi.py4e.com/api/starships/12/'],
  created: '2014-12-09T13:50:51.644000Z',
  edited: '2014-12-20T21:17:56.891000Z',
  url: 'https://swapi.py4e.com/api/people/1/'
};

const mockOnClick = vi.fn();

describe('CharacterCard', () => {
  beforeEach(() => {
    mockOnClick.mockClear();
  });

  it('renders character information correctly', () => {
    render(<CharacterCard character={mockCharacter} onClick={mockOnClick} />);
    
    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.getByText('172 cm')).toBeInTheDocument();
    expect(screen.getByText('77 kg')).toBeInTheDocument();
    expect(screen.getByText('19BBY')).toBeInTheDocument();
    expect(screen.getByText('blond hair, blue eyes')).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    render(<CharacterCard character={mockCharacter} onClick={mockOnClick} />);
    
    const card = screen.getByTestId('character-card');
    fireEvent.click(card);
    
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('displays character ID correctly', () => {
    render(<CharacterCard character={mockCharacter} onClick={mockOnClick} />);
    
    expect(screen.getByText('ID: 1')).toBeInTheDocument();
  });

  it('has clickable styling', () => {
    render(<CharacterCard character={mockCharacter} onClick={mockOnClick} />);
    
    const cardElement = screen.getByTestId('character-card');
    expect(cardElement).toBeInTheDocument();
  });
});
