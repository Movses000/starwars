import { renderHook, act } from '@testing-library/react';
import { useLocalCharacter } from '../useLocalCharacter';
import { LocalCharactersProvider } from '../../contexts/LocalCharactersContext';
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

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <LocalCharactersProvider>
    {children}
  </LocalCharactersProvider>
);

describe('useLocalCharacter', () => {
  beforeEach(() => {
    // Очищаем localStorage перед каждым тестом
    localStorage.clear();
  });

  it('creates local character from base character', () => {
    const { result } = renderHook(() => useLocalCharacter('test-url'), { wrapper });

    act(() => {
      const newLocal = result.current.createLocalCharacter(mockCharacter);
      expect(newLocal).toEqual(mockCharacter);
    });

    expect(result.current.localCharacter).toEqual(mockCharacter);
    expect(result.current.hasChanges).toBe(false);
  });

  it('updates local character and marks as changed', () => {
    const { result } = renderHook(() => useLocalCharacter('test-url'), { wrapper });

    act(() => {
      result.current.createLocalCharacter(mockCharacter);
    });

    act(() => {
      result.current.updateLocalCharacter({ name: 'Anakin Skywalker' });
    });

    expect(result.current.localCharacter?.name).toBe('Anakin Skywalker');
    expect(result.current.hasChanges).toBe(true);
  });

  it('clears local data', () => {
    const { result } = renderHook(() => useLocalCharacter('test-url'), { wrapper });

    act(() => {
      result.current.createLocalCharacter(mockCharacter);
      result.current.clearLocalData();
    });

    expect(result.current.localCharacter).toBeNull();
    expect(result.current.hasChanges).toBe(false);
  });
});
