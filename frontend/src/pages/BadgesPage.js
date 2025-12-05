import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const badges = [
  { title: 'First Submission', desc: 'Submitted first assignment' },
  { title: 'Quiz Master', desc: 'Scored 90%+ on 3 quizzes' },
  { title: 'Fast Learner', desc: 'Completed a course in under a week' },
];

const BadgesPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Badges</Typography>
      <Grid container spacing={3}>
        {badges.map((b, i) => (
          <Grid key={i} item xs={12} md={4}>
            <Card>
              <CardContent>
                <Avatar sx={{ bgcolor: 'secondary.main', mb: 1 }}>
                  <EmojiEventsIcon />
                </Avatar>
                <Typography variant="h6">{b.title}</Typography>
                <Typography variant="body2" color="text.secondary">{b.desc}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default BadgesPage;
