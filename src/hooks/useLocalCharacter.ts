import { useState, useEffect } from 'react';
import type { Character } from '../types/starwars';
import { useLocalCharacters as useGlobalLocalCharacters } from '../contexts/LocalCharactersContext';

export const useLocalCharacter = (characterUrl: string) => {
  const [hasChanges, setHasChanges] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Character>>({});
  
  const { 
    getLocalCharacter, 
    updateLocalCharacter: updateGlobalLocalCharacter, 
    clearLocalCharacter: clearGlobalLocalCharacter 
  } = useGlobalLocalCharacters();

  const localCharacter = getLocalCharacter(characterUrl);

  const createLocalCharacter = (baseCharacter: Character) => {
    const newLocalCharacter = { ...baseCharacter };
    updateGlobalLocalCharacter(characterUrl, newLocalCharacter);
    setHasChanges(false);
    setEditForm(newLocalCharacter);
    return newLocalCharacter;
  };

  const updateLocalCharacter = (updates: Partial<Character>) => {
    if (localCharacter) {
      const updated = { ...localCharacter, ...updates };
      updateGlobalLocalCharacter(characterUrl, updated);
      setHasChanges(true);
    }
  };

  const saveChanges = () => {
    if (localCharacter) {
      // Обновляем глобальное состояние с текущими изменениями
      const updatedCharacter = { ...localCharacter, ...editForm };
      updateGlobalLocalCharacter(characterUrl, updatedCharacter);
      setHasChanges(false);
    }
  };

  const resetChanges = () => {
    if (localCharacter) {
      setEditForm(localCharacter);
      setHasChanges(false);
    }
  };

  const clearLocalData = () => {
    clearGlobalLocalCharacter(characterUrl);
    setHasChanges(false);
    setEditForm({});
  };

  // Синхронизируем editForm с localCharacter при изменении
  useEffect(() => {
    if (localCharacter) {
      setEditForm(localCharacter);
    }
  }, [localCharacter]);

  return {
    localCharacter,
    hasChanges,
    editForm,
    setEditForm,
    createLocalCharacter,
    updateLocalCharacter,
    saveChanges,
    resetChanges,
    clearLocalData
  };
};
