import { renderHook, waitFor, act } from '@testing-library/react';
import { useCharacters } from '../useCharacters';
import { starwarsApi } from '../../services/starwarsApi';

// Mock the API service
vi.mock('../../services/starwarsApi');

const mockStarwarsApi = vi.mocked(starwarsApi);

const mockCharacters = [
  {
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
  }
];

const mockApiResponse = {
  count: 1,
  next: null,
  previous: null,
  results: mockCharacters
};

describe('useCharacters', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches characters on mount', async () => {
    mockStarwarsApi.getCharacters.mockResolvedValue(mockApiResponse);

    const { result } = renderHook(() => useCharacters());

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.characters).toEqual(mockCharacters);
    expect(result.current.totalCount).toBe(1);
    expect(result.current.error).toBeNull();
  });

  it('handles API errors', async () => {
    const errorMessage = 'API Error';
    mockStarwarsApi.getCharacters.mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => useCharacters());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe(errorMessage);
    expect(result.current.characters).toEqual([]);
  });

  it('updates filters correctly', async () => {
    mockStarwarsApi.getCharacters.mockResolvedValue(mockApiResponse);

    const { result } = renderHook(() => useCharacters());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.updateFilters({ search: 'Luke' });
    });

    expect(result.current.filters.search).toBe('Luke');
    expect(result.current.filters.page).toBe(1); // Should reset to 1 when search changes
  });

  it('updates page without resetting search', async () => {
    mockStarwarsApi.getCharacters.mockResolvedValue(mockApiResponse);

    const { result } = renderHook(() => useCharacters());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.updateFilters({ page: 2 });
    });

    // Wait for the effect to run and update the state
    await waitFor(() => {
      expect(result.current.filters.page).toBe(2);
    });

    expect(result.current.filters.search).toBe(''); // Should remain unchanged
  });
});
