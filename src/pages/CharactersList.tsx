import React from 'react';
import { 
  Typography, 
  Box, 
  Alert, 
  CircularProgress,
  Paper
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CharacterCard } from '../components/CharacterCard';
import { SearchAndFilters } from '../components/SearchAndFilters';
import { PaginationComponent } from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import { useLocalCharacters } from '../contexts/LocalCharactersContext';
import type { Character } from '../types/starwars';

export const CharactersList: React.FC = () => {
  const navigate = useNavigate();
  const { 
    characters, 
    loading, 
    error, 
    totalCount, 
    filters, 
    updateFilters 
  } = useCharacters();
  
  const { getLocalCharacter } = useLocalCharacters();

  const handleCharacterClick = (character: Character) => {
    const characterId = character.url.split('/').slice(-2)[0];
    navigate(`/character/${characterId}`);
  };

  const handleSearchChange = (search: string) => {
    updateFilters({ search });
  };

  const handlePageChange = (page: number) => {
    updateFilters({ page });
  };

  // Функция для получения персонажа с учетом локальных изменений
  const getDisplayCharacter = (character: Character): Character => {
    const localCharacter = getLocalCharacter(character.url);
    return localCharacter || character;
  };

  const totalPages = Math.ceil(totalCount / 10);

  if (error) {
    return (
      <Box sx={{ 
        width: '100%', 
        maxWidth: '1200px', 
        mx: 'auto',
        mt: 4,
        px: 2
      }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      width: '100%', 
      maxWidth: '1200px', 
      mx: 'auto',
      py: 4,
      px: 2
    }}>
      {/* Заголовок */}
      <Box textAlign="center" mb={4}>
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          Star Wars Characters
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Исследуйте галактику через персонажей вселенной Звездных Войн
        </Typography>
      </Box>

      {/* Поиск - фиксированная высота */}
      <Box sx={{ mb: 3, minHeight: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <SearchAndFilters 
          onSearchChange={handleSearchChange}
          searchValue={filters.search}
        />
      </Box>

      {/* Основной контент */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {loading ? (
          <Box display="flex" justifyContent="center" py={8}>
            <CircularProgress size={60} />
          </Box>
        ) : (
          <>
            {characters.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: 'center', maxWidth: '600px', width: '100%' }}>
                <Typography variant="h6" color="text.secondary">
                  Персонажи не найдены
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Попробуйте изменить параметры поиска
                </Typography>
              </Paper>
            ) : (
              <>
                {/* Сетка персонажей */}
                <Box 
                  sx={{ 
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: 'repeat(2, 1fr)',
                      md: 'repeat(3, 1fr)'
                    },
                    gap: 3,
                    mb: 4,
                    width: '100%',
                    justifyContent: 'center'
                  }}
                >
                  {characters.map((character) => {
                    const displayCharacter = getDisplayCharacter(character);
                    return (
                      <Box key={character.url} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <CharacterCard
                          character={displayCharacter}
                          onClick={() => handleCharacterClick(character)}
                        />
                      </Box>
                    );
                  })}
                </Box>

                {/* Пагинация */}
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                  <PaginationComponent
                    currentPage={filters.page}
                    totalPages={totalPages}
                    totalCount={totalCount}
                    onPageChange={handlePageChange}
                  />
                </Box>
              </>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};
