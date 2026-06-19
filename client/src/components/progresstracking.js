import React from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import TimelineIcon from '@mui/icons-material/Timeline';
import { Line } from 'react-chartjs-2'; // ✅ Import the Line chart from react-chartjs-2
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const progresstracking = () => {
  // Example data for the progress graph
  const data = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'], // X-axis labels (e.g., weeks)
    datasets: [
      {
        label: 'Project Progress',
        data: [20, 40, 60, 80, 90, 100], // Progress values over time
        borderColor: 'rgba(75, 192, 192, 1)', // Line color
        backgroundColor: 'rgba(75, 192, 192, 0.2)', // Fill color under the line
        fill: true, // Fill under the line
        tension: 0.4, // Smooth the line curve
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Project Progress Over Time',
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem) => `${tooltipItem.raw}%`, // Show percentage on hover
        },
      },
    },
  };

  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" align="center" gutterBottom>
          Progress Tracking
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" paragraph>
          Stay on top of your projects with visual insights and milestones.
        </Typography>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom>
                Tracking Features
              </Typography>
              <ul>
                <li>Timeline and Gantt charts</li>
                <li>Milestone setting</li>
                <li>Real-time status updates</li>
                <li>Completion metrics and insights</li>
              </ul>
            </Paper>
          </Grid>

          {/* Graph Section */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <TimelineIcon color="primary" sx={{ fontSize: 80, mb: 2 }} />
              <Typography align="center" paragraph>
                Visualize your path to project success.
              </Typography>
              
              {/* The progress graph */}
              <Line data={data} options={options} />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default progresstracking;
