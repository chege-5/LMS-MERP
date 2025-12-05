import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, Button } from '@mui/material';

const QuizzesPage = () => {
  const quizzes = [
    { title: 'Meter Basics', duration: '10 mins' },
    { title: 'Rhyme Schemes', duration: '15 mins' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Quizzes</Typography>
      <Paper sx={{ p: 2 }}>
        <List>
          {quizzes.map((q, i) => (
            <ListItem key={i} secondaryAction={<Button size="small" variant="contained">Start</Button>}>
              <ListItemText primary={q.title} secondary={`Duration: ${q.duration}`} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default QuizzesPage;
