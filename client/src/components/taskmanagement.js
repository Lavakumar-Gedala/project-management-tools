import React from 'react';
import { Box, Container, Typography, Grid, Paper, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const features = [
  'Create, assign, and prioritize tasks with ease',
  'Set deadlines and receive reminders',
  'Drag-and-drop task organization',
  'Filter tasks by status, priority, or team member',
  'Integrate with calendar and notifications',
];

const taskmanagement = () => {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        {/* Title */}
        <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
          Task Management
        </Typography>

        {/* Description */}
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
          Stay on top of your work by managing tasks effectively with smart tools and collaborative features.
        </Typography>

        {/* Feature Grid */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom>
                Features You'll Love
              </Typography>
              <List>
                {features.map((item, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <CheckCircleIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="/Task-Management-Strategies-1024x775.webp"
              alt="Task Management"
              sx={{
                width: '100%',
                maxHeight: 400,
                objectFit: 'contain',
                borderRadius: 2,
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default taskmanagement;
