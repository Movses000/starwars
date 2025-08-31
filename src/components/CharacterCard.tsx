import React from 'react';
import { Card, CardContent, Typography, Chip, Box, Avatar } from '@mui/material';
import { Person, Height, Scale, Cake, Wc } from '@mui/icons-material';
import type { Character } from '../types/starwars';

interface CharacterCardProps {
  character: Character;
  onClick: () => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, onClick }) => {
  const getGenderIcon = (gender: string) => {
    switch (gender.toLowerCase()) {
      case 'male': return <Wc color="primary" />;
      case 'female': return <Wc color="secondary" />;
      default: return <Wc color="action" />;
    }
  };

  return (
    <Card 
      data-testid="character-card"
      sx={{ 
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4
        }
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          <Avatar 
            sx={{ 
              bgcolor: 'primary.main',
              width: 56,
              height: 56,
              mr: 2
            }}
          >
            <Person />
          </Avatar>
          <Box>
            <Typography variant="h6" component="div" fontWeight="bold">
              {character.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ID: {character.url.split('/').slice(-2)[0]}
            </Typography>
          </Box>
        </Box>

        <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
          <Chip 
            icon={<Height />}
            label={`${character.height} cm`}
            size="small"
            variant="outlined"
          />
          <Chip 
            icon={<Scale />}
            label={`${character.mass} kg`}
            size="small"
            variant="outlined"
          />
          <Chip 
            icon={<Cake />}
            label={character.birth_year}
            size="small"
            variant="outlined"
          />
        </Box>

        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="body2" color="text.secondary">
            {character.hair_color} hair, {character.eye_color} eyes
          </Typography>
          {getGenderIcon(character.gender)}
        </Box>
      </CardContent>
    </Card>
  );
};
