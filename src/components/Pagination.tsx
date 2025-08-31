import React from 'react';
import { Box, Pagination, Typography } from '@mui/material';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
}

export const PaginationComponent: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalCount,
  onPageChange
}) => {
  if (totalPages <= 1) return null;

  return (
    <Box 
      display="flex" 
      flexDirection="column" 
      alignItems="center" 
      gap={2}
      sx={{ 
        mt: 4, 
        mb: 2,
        minHeight: '80px',
        justifyContent: 'center'
      }}
    >
      <Typography variant="body2" color="text.secondary" textAlign="center">
        Показано {((currentPage - 1) * 10) + 1} - {Math.min(currentPage * 10, totalCount)} из {totalCount} персонажей
      </Typography>
      
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={(_, page) => onPageChange(page)}
        color="primary"
        size="large"
        showFirstButton
        showLastButton
        sx={{
          '& .MuiPaginationItem-root': {
            borderRadius: 1,
          }
        }}
      />
    </Box>
  );
};
