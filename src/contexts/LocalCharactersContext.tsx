import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Character } from '../types/starwars';

interface LocalCharactersContextType {
  localCharacters: Record<string, Character>;
  updateLocalCharacter: (characterUrl: string, character: Character) => void;
  getLocalCharacter: (characterUrl: string) => Character | null;
  clearLocalCharacter: (characterUrl: string) => void;
  clearAllLocalCharacters: () => void;
}

const LocalCharactersContext = createContext<LocalCharactersContextType | undefined>(undefined);

const STORAGE_KEY = 'starwars_local_characters';

export const LocalCharactersProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [localCharacters, setLocalCharacters] = useState<Record<string, Character>>({});

  // Загружаем локальных персонажей из localStorage при инициализации
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setLocalCharacters(parsed);
      }
    } catch (error) {
      console.error('Failed to load local characters:', error);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  // Сохраняем в localStorage при изменении
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(localCharacters));
  }, [localCharacters]);

  const updateLocalCharacter = (characterUrl: string, character: Character) => {
    setLocalCharacters(prev => ({
      ...prev,
      [characterUrl]: character
    }));
  };

  const getLocalCharacter = (characterUrl: string): Character | null => {
    return localCharacters[characterUrl] || null;
  };

  const clearLocalCharacter = (characterUrl: string) => {
    setLocalCharacters(prev => {
      const newState = { ...prev };
      delete newState[characterUrl];
      return newState;
    });
  };

  const clearAllLocalCharacters = () => {
    setLocalCharacters({});
  };

  return (
    <LocalCharactersContext.Provider value={{
      localCharacters,
      updateLocalCharacter,
      getLocalCharacter,
      clearLocalCharacter,
      clearAllLocalCharacters
    }}>
      {children}
    </LocalCharactersContext.Provider>
  );
};

export const useLocalCharacters = () => {
  const context = useContext(LocalCharactersContext);
  if (context === undefined) {
    throw new Error('useLocalCharacters must be used within a LocalCharactersProvider');
  }
  return context;
};
