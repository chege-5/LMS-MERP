import React from 'react';
import { Grid, Paper, Typography, Card, CardContent, LinearProgress, Box, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Assignment, EmojiEvents, MenuBook } from '@mui/icons-material';
import { motion } from 'framer-motion';

const data = [
  { name: 'Mon', hours: 2 },
  { name: 'Tue', hours: 4 },
  { name: 'Wed', hours: 1 },
  { name: 'Thu', hours: 3 },
  { name: 'Fri', hours: 5 },
  { name: 'Sat', hours: 2 },
  { name: 'Sun', hours: 1 },
];

const StudentDashboard = ({ user }) => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome back, {user.full_name}!
      </Typography>
      
      {/* Stats Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Card sx={{ bgcolor: 'primary.light', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center">
                  <EmojiEvents fontSize="large" sx={{ mr: 2 }} />
                  <Box>
                    <Typography variant="h4">{user.points}</Typography>
                    <Typography variant="subtitle1">Total Points</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <Card sx={{ bgcolor: 'secondary.main', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <MenuBook fontSize="large" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">4</Typography>
                  <Typography variant="subtitle1">Active Courses</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Card sx={{ bgcolor: 'warning.main', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Assignment fontSize="large" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">3</Typography>
                  <Typography variant="subtitle1">Pending Assignments</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
          </motion.div>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Study Activity Chart */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" gutterBottom>Study Activity (Hours)</Typography>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="hours" fill="#2E7D32" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Upcoming Deadlines */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '400px', overflow: 'auto' }}>
            <Typography variant="h6" gutterBottom>Upcoming Deadlines</Typography>
            <List>
              <ListItem>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'error.main' }}>
                    <Assignment />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="Poetry Analysis" secondary="Due: Tomorrow, 11:59 PM" />
              </ListItem>
              <ListItem>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'info.main' }}>
                    <Assignment />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="React Project" secondary="Due: Dec 10, 2025" />
              </ListItem>
              <ListItem>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'warning.main' }}>
                    <Assignment />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="History Quiz" secondary="Due: Dec 12, 2025" />
              </ListItem>
            </List>
          </Paper>
        </Grid>

        {/* Course Progress */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Course Progress</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 2 }}>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body1">Introduction to Poetry</Typography>
                    <Typography variant="body2">75%</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={75} sx={{ height: 10, borderRadius: 5 }} />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ mb: 2 }}>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body1">Advanced Mathematics</Typography>
                    <Typography variant="body2">45%</Typography>
                  </Box>
                  <LinearProgress variant="determinate" value={45} color="secondary" sx={{ height: 10, borderRadius: 5 }} />
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentDashboard;
