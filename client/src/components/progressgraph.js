import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { week: 'Week 1', progress: 10 },
  { week: 'Week 2', progress: 30 },
  { week: 'Week 3', progress: 50 },
  { week: 'Week 4', progress: 70 },
  { week: 'Week 5', progress: 90 },
  { week: 'Week 6', progress: 100 },
];

const ProgressDetails = () => {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>
        Team Progress Overview
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Here’s how your team has been progressing over the weeks in your project journey.
      </Typography>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="progress" stroke="#1976d2" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </Container>
  );
};

export default ProgressDetails;
