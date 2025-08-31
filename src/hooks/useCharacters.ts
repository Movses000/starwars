import { useState, useEffect, useCallback } from 'react';
import type { Character, CharacterFilters } from '../types/starwars';
import { starwarsApi } from '../services/starwarsApi';

export const useCharacters = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [filters, setFilters] = useState<CharacterFilters>({
    search: '',
    page: 1
  });

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await starwarsApi.getCharacters(filters.page, filters.search);
      setCharacters(response.results);
      setTotalCount(response.count);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка');
    } finally {
      setLoading(false);
    }
  }, [filters.page, filters.search]);

  const updateFilters = useCallback((newFilters: Partial<CharacterFilters>) => {
    setFilters(prev => {
      const updatedFilters = { ...prev, ...newFilters };
      
      // Сбрасываем страницу на 1 только при изменении поиска
      if (newFilters.search !== undefined && newFilters.search !== prev.search) {
        updatedFilters.page = 1;
      }
      
      return updatedFilters;
    });
  }, []);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  return {
    characters,
    loading,
    error,
    totalCount,
    filters,
    updateFilters,
    refetch: fetchCharacters
  };
};
