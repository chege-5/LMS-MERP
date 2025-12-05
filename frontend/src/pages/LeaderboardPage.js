import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemAvatar, Avatar, ListItemText, Chip } from '@mui/material';

const sample = [
  { name: 'Alice Doe', points: 1420 },
  { name: 'John Smith', points: 1210 },
  { name: 'You', points: 980 },
];

const LeaderboardPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Leaderboard</Typography>
      <Paper sx={{ p: 2 }}>
        <List>
          {sample.map((u, idx) => (
            <ListItem key={idx} secondaryAction={<Chip color="primary" label={`${u.points} pts`} />}> 
              <ListItemAvatar>
                <Avatar>{u.name.charAt(0)}</Avatar>
              </ListItemAvatar>
              <ListItemText primary={`${idx + 1}. ${u.name}`} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default LeaderboardPage;
