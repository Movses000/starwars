import axios from 'axios';
import type { Character, ApiResponse } from '../types/starwars';

const BASE_URL = 'https://swapi.py4e.com/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const starwarsApi = {
  async getCharacters(page: number = 1, search?: string): Promise<ApiResponse<Character>> {
    try {
      const params = new URLSearchParams();
      if (page > 1) params.append('page', page.toString());
      if (search) params.append('search', search);
      
      const response = await api.get(`/people/?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch characters:', error);
      throw new Error('Не удалось загрузить персонажей');
    }
  },

  async getCharacter(url: string): Promise<Character> {
    try {
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch character:', error);
      throw new Error('Не удалось загрузить информацию о персонаже');
    }
  }
};
