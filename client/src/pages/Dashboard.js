import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user } = useAuth();

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome, {user?.username}!
        </Typography>
        <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Your Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            This is your personal dashboard. You can start managing your tasks here.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}

export default Dashboard; 