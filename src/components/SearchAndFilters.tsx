import React, { useState, useEffect } from 'react';
import { 
  TextField, 
  Box, 
  InputAdornment,
  IconButton,
  Tooltip
} from '@mui/material';
import { Search, Clear } from '@mui/icons-material';

interface SearchAndFiltersProps {
  onSearchChange: (search: string) => void;
  searchValue: string;
}

export const SearchAndFilters: React.FC<SearchAndFiltersProps> = ({ 
  onSearchChange, 
  searchValue 
}) => {
  const [localSearch, setLocalSearch] = useState(searchValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(localSearch);
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearch, onSearchChange]);

  const handleClear = () => {
    setLocalSearch('');
    onSearchChange('');
  };

  return (
    <Box sx={{ width: '100%', maxWidth: '600px', mx: 'auto' }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Поиск персонажей..."
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search color="action" />
            </InputAdornment>
          ),
          endAdornment: localSearch && (
            <InputAdornment position="end">
              <Tooltip title="Очистить поиск">
                <IconButton onClick={handleClear} size="small">
                  <Clear />
                </IconButton>
              </Tooltip>
            </InputAdornment>
          )
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            height: '56px',
            '&:hover fieldset': {
              borderColor: 'primary.main',
            },
          }
        }}
      />
    </Box>
  );
};
