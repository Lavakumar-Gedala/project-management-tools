import React from 'react';
import { Box, Container, Typography, Button, Grid, Paper } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import TaskIcon from '@mui/icons-material/Task';
import GroupIcon from '@mui/icons-material/Group';
import TimelineIcon from '@mui/icons-material/Timeline';
import NotificationsIcon from '@mui/icons-material/Notifications';

const Hero = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <TaskIcon sx={{ fontSize: 40 }} />,
      title: 'Task Management',
      description: 'Organize and track your tasks with ease. Set priorities, deadlines, and monitor progress.',
      link: '/task-management',
    },
    {
      icon: <GroupIcon sx={{ fontSize: 40 }} />,
      title: 'Team Collaboration',
      description: 'Work seamlessly with your team. Share tasks, communicate, and stay in sync.',
      link: '/team-collaboration',
    },
    {
      icon: <TimelineIcon sx={{ fontSize: 40 }} />,
      title: 'Progress Tracking',
      description: 'Visualize your project progress with intuitive charts and analytics.',
      link: '/progress-tracking',
    },
    {
      icon: <NotificationsIcon sx={{ fontSize: 40 }} />,
      title: 'Smart Notifications',
      description: 'Stay updated with real-time notifications for task updates and deadlines.',
      link: '/smart-notifications',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h2"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: 'bold',
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                }}
              >
                Manage Projects with Ease
              </Typography>
              <Typography
                variant="h5"
                paragraph
                sx={{ mb: 4, opacity: 0.9 }}
              >
                Streamline your workflow, collaborate with your team, and achieve your goals faster with our powerful project management tools.
              </Typography>
              {!isAuthenticated && (
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    component={RouterLink}
                    to="/register"
                    sx={{ px: 4, py: 1.5 }}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outlined"
                    color="inherit"
                    size="large"
                    component={RouterLink}
                    to="/login"
                    sx={{ px: 4, py: 1.5 }}
                  >
                    Login
                  </Button>
                </Box>
              )}
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="/image.jpg"
                alt="Project Management"
                sx={{
                  width: '100%',
                  maxWidth: 500,
                  height: 'auto',
                  display: { xs: 'none', md: 'block' },
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          align="center"
          gutterBottom
          sx={{ mb: 6 }}
        >
          Powerful Features
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper
                component={RouterLink}
                to={feature.link}
                elevation={2}
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 4,
                  },
                }}
              >
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h5" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box sx={{ bgcolor: 'grey.100', py: 8 }}>
        <Container maxWidth="md">
          <Box
            sx={{
              textAlign: 'center',
              p: 4,
              borderRadius: 2,
              bgcolor: 'white',
              boxShadow: 1,
            }}
          >
            <Typography variant="h4" component="h2" gutterBottom>
              Ready to Get Started?
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph>
              Join thousands of teams who are already using our platform to manage their projects effectively.
            </Typography>
            {!isAuthenticated && (
              <Button
                variant="contained"
                color="primary"
                size="large"
                component={RouterLink}
                to="/register"
                sx={{ mt: 2, px: 4, py: 1.5 }}
              >
                Start Free Trial
              </Button>
            )}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Hero;
