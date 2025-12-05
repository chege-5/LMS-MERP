import React from 'react';
import { Box, Typography, Grid, Card, CardContent, LinearProgress } from '@mui/material';

const MyCoursesPage = () => {
  const myCourses = [
    { title: 'Introduction to Poetry', progress: 72 },
    { title: 'Advanced Mathematics', progress: 44 },
  ];
  return (
    <Box>
      <Typography variant="h4" gutterBottom>My Courses</Typography>
      <Grid container spacing={3}>
        {myCourses.map((c, i) => (
          <Grid key={i} item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>{c.title}</Typography>
                <LinearProgress variant="determinate" value={c.progress} sx={{ height: 10, borderRadius: 5 }} />
                <Typography variant="caption" color="text.secondary">{c.progress}% completed</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MyCoursesPage;
