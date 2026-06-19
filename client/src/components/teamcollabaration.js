import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button } from '@mui/material';
import GroupWorkIcon from '@mui/icons-material/GroupWork';

const teamcollaboration = () => {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" align="center" gutterBottom>
          Team Collaboration
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" paragraph>
          Collaborate effectively with real-time updates, shared tasks, and communication tools.
        </Typography>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom>
                Collaboration Tools
              </Typography>
              <ul>
                <li>Shared task boards</li>
                <li>Real-time chat and comments</li>
                <li>Mentions and notifications</li>
                <li>Team roles and permissions</li>
              </ul>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <GroupWorkIcon color="primary" sx={{ fontSize: 80, mb: 2 }} />
              <Typography align="center">
                Work better together with centralized collaboration.
              </Typography>
              <Button variant="contained" color="primary" sx={{ mt: 2 }}>
                Explore Collaboration
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default teamcollaboration;