import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button } from '@mui/material';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';

const SmartNotifications = () => {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" align="center" gutterBottom>
          Smart Notifications
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" paragraph>
          Stay informed with timely alerts and custom notification settings.
        </Typography>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom>
                Notification Features
              </Typography>
              <ul>
                <li>Custom notification preferences</li>
                <li>Email and in-app alerts</li>
                <li>Reminders for deadlines and tasks</li>
                <li>Real-time updates for team activity</li>
              </ul>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <NotificationsActiveIcon color="primary" sx={{ fontSize: 80, mb: 2 }} />
              <Typography align="center">
                Never miss an important update again.
              </Typography>
              <Button variant="contained" color="primary" sx={{ mt: 2 }}>
                Configure Alerts
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SmartNotifications;