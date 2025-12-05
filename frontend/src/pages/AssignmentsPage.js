import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemIcon, ListItemText, Button } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';

const AssignmentsPage = () => {
  const assignments = [
    { title: 'Write a Sonnet', due: 'Dec 15, 2025' },
    { title: 'Poetry Analysis', due: 'Dec 20, 2025' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Assignments</Typography>
      <Paper sx={{ p: 2 }}>
        <List>
          {assignments.map((a, i) => (
            <ListItem key={i} secondaryAction={<Button size="small" variant="outlined">Submit</Button>}>
              <ListItemIcon><AssignmentIcon color="primary" /></ListItemIcon>
              <ListItemText primary={a.title} secondary={`Due: ${a.due}`} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default AssignmentsPage;
