import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  Chip,
  Avatar,
  Divider,
  Alert,
  CircularProgress,
  IconButton
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Save,
  Cancel,
  Delete,
  Person
} from '@mui/icons-material';
import { starwarsApi } from '../services/starwarsApi';
import { useLocalCharacter } from '../hooks/useLocalCharacter';
import type { Character } from '../types/starwars';

export const CharacterDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const characterUrl = `https://swapi.py4e.com/api/people/${id}/`;
  const { 
    localCharacter, 
    hasChanges, 
    editForm,
    setEditForm,
    createLocalCharacter,
    updateLocalCharacter, 
    saveChanges, 
    clearLocalData 
  } = useLocalCharacter(characterUrl);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        setLoading(true);
        const data = await starwarsApi.getCharacter(characterUrl);
        setCharacter(data);
        setEditForm(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCharacter();
    }
  }, [id, characterUrl]);

  const handleEdit = () => {
    // Если локального персонажа нет, создаем его из базового
    if (!localCharacter && character) {
      const newLocal = createLocalCharacter(character);
      setEditForm(newLocal);
    } else {
      setEditForm(localCharacter || character || {});
    }
    setIsEditing(true);
  };

  const handleSave = () => {
    if (localCharacter && character) {
      // Обновляем локального персонажа всеми изменениями из формы
      const updatedCharacter = { ...localCharacter, ...editForm };
      updateLocalCharacter(updatedCharacter);
      // Сохраняем в localStorage
      saveChanges();
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Возвращаем форму к последнему сохраненному состоянию
    setEditForm(localCharacter || character || {});
  };

  const handleFieldChange = (field: keyof Character, value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const handleClearLocalData = () => {
    clearLocalData();
    setIsEditing(false);
    setEditForm(character || {});
  };

  if (loading) {
    return (
      <Box sx={{ 
        width: '100%', 
        maxWidth: '1200px', 
        mx: 'auto',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        minHeight: '60vh'
      }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error || !character) {
    return (
      <Box sx={{ 
        width: '100%', 
        maxWidth: '1200px', 
        mx: 'auto',
        py: 4,
        px: 2,
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh'
      }}>
        <Alert severity="error" sx={{ mb: 3, maxWidth: '600px', width: '100%' }}>
          {error || 'Персонаж не найден'}
        </Alert>
        <Button startIcon={<ArrowBack />} onClick={() => navigate('/')}>
          Вернуться к списку
        </Button>
      </Box>
    );
  }

  const displayCharacter = localCharacter || character;

  return (
    <Box sx={{ 
      width: '100%', 
      maxWidth: '1200px', 
      mx: 'auto',
      py: 4,
      px: 2
    }}>
      {/* Заголовок */}
      <Box display="flex" alignItems="center" mb={3} justifyContent="center">
        <IconButton onClick={() => navigate('/')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" component="h1" fontWeight="bold">
          {displayCharacter.name}
        </Typography>
      </Box>

      {/* Уведомление об изменениях */}
      {hasChanges && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <Alert severity="info" sx={{ maxWidth: '800px', width: '100%' }}>
            У вас есть несохраненные изменения в локальных данных
          </Alert>
        </Box>
      )}

      {/* Основной контент */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box 
          sx={{ 
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: '1fr 2fr'
            },
            gap: 3,
            maxWidth: '1000px',
            width: '100%'
          }}
        >
          {/* Левая панель с аватаром и кнопками */}
          <Paper sx={{ p: 3, textAlign: 'center', height: 'fit-content' }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                mx: 'auto',
                mb: 2,
                bgcolor: 'primary.main'
              }}
            >
              <Person sx={{ fontSize: 60 }} />
            </Avatar>
            
            <Typography variant="h6" gutterBottom>
              {displayCharacter.name}
            </Typography>
            
            <Box display="flex" gap={1} flexWrap="wrap" justifyContent="center" mt={2}>
              <Chip label={displayCharacter.gender} color="primary" />
              <Chip label={displayCharacter.birth_year} variant="outlined" />
            </Box>

            <Box mt={3}>
              <Button
                variant="contained"
                startIcon={isEditing ? <Save /> : <Edit />}
                onClick={isEditing ? handleSave : handleEdit}
                fullWidth
                sx={{ mb: 1 }}
              >
                {isEditing ? 'Сохранить' : 'Редактировать'}
              </Button>
              
              {isEditing && (
                <Button
                  variant="outlined"
                  startIcon={<Cancel />}
                  onClick={handleCancel}
                  fullWidth
                  sx={{ mb: 1 }}
                >
                  Отмена
                </Button>
              )}
              
              {localCharacter && (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<Delete />}
                  onClick={handleClearLocalData}
                  fullWidth
                >
                  Очистить локальные данные
                </Button>
              )}
            </Box>
          </Paper>

          {/* Правая панель с формой */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Основная информация
            </Typography>
            
            <Box 
              sx={{ 
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)'
                },
                gap: 2
              }}
            >
              <TextField
                fullWidth
                label="Имя"
                value={editForm.name || ''}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Рост (см)"
                value={editForm.height || ''}
                onChange={(e) => handleFieldChange('height', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Вес (кг)"
                value={editForm.mass || ''}
                onChange={(e) => handleFieldChange('mass', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Год рождения"
                value={editForm.birth_year || ''}
                onChange={(e) => handleFieldChange('birth_year', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Цвет волос"
                value={editForm.hair_color || ''}
                onChange={(e) => handleFieldChange('hair_color', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Цвет кожи"
                value={editForm.skin_color || ''}
                onChange={(e) => handleFieldChange('skin_color', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Цвет глаз"
                value={editForm.eye_color || ''}
                onChange={(e) => handleFieldChange('eye_color', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Пол"
                value={editForm.gender || ''}
                onChange={(e) => handleFieldChange('gender', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
            </Box>

            <Divider sx={{ my: 3 }} />
            
            <Typography variant="h6" gutterBottom>
              Дополнительная информация
            </Typography>
            
            <Box 
              sx={{ 
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)'
                },
                gap: 2
              }}
            >
              <TextField
                fullWidth
                label="Родная планета"
                value={editForm.homeworld || ''}
                onChange={(e) => handleFieldChange('homeworld', e.target.value)}
                disabled={!isEditing}
                margin="normal"
              />
              
              <TextField
                fullWidth
                label="Фильмы"
                value={editForm.films?.length || 0}
                disabled
                margin="normal"
                helperText="Количество фильмов"
              />
              
              <TextField
                fullWidth
                label="Виды"
                value={editForm.species?.length || 0}
                disabled
                margin="normal"
                helperText="Количество видов"
              />
              
              <TextField
                fullWidth
                label="Транспорт"
                value={editForm.vehicles?.length || 0}
                disabled
                margin="normal"
                helperText="Количество транспортных средств"
              />
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};
