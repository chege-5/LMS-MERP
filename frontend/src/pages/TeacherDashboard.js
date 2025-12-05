import React from 'react';
import { Grid, Paper, Typography, Card, CardContent, Box, List, ListItem, ListItemText, ListItemAvatar, Avatar, Button } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { People, Class, AssignmentTurnedIn, Add } from '@mui/icons-material';

const enrollmentData = [
  { month: 'Jan', students: 20 },
  { month: 'Feb', students: 25 },
  { month: 'Mar', students: 35 },
  { month: 'Apr', students: 30 },
  { month: 'May', students: 45 },
  { month: 'Jun', students: 50 },
];

const TeacherDashboard = ({ user }) => {
  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Instructor Dashboard</Typography>
        <Button variant="contained" startIcon={<Add />}>Create New Course</Button>
      </Box>
      
      {/* Stats Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: 'primary.dark', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <People fontSize="large" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">124</Typography>
                  <Typography variant="subtitle1">Total Students</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: 'secondary.dark', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Class fontSize="large" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">5</Typography>
                  <Typography variant="subtitle1">Active Courses</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: 'error.dark', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <AssignmentTurnedIn fontSize="large" sx={{ mr: 2 }} />
                <Box>
                  <Typography variant="h4">18</Typography>
                  <Typography variant="subtitle1">Assignments to Grade</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Enrollment Trends */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" gutterBottom>Student Enrollment Trends</Typography>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="students" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Recent Submissions */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '400px', overflow: 'auto' }}>
            <Typography variant="h6" gutterBottom>Recent Submissions</Typography>
            <List>
              <ListItem secondaryAction={<Button size="small">Grade</Button>}>
                <ListItemAvatar>
                  <Avatar>JS</Avatar>
                </ListItemAvatar>
                <ListItemText primary="John Smith" secondary="Poetry Analysis - 2 mins ago" />
              </ListItem>
              <ListItem secondaryAction={<Button size="small">Grade</Button>}>
                <ListItemAvatar>
                  <Avatar>AD</Avatar>
                </ListItemAvatar>
                <ListItemText primary="Alice Doe" secondary="React Project - 1 hour ago" />
              </ListItem>
              <ListItem secondaryAction={<Button size="small">Grade</Button>}>
                <ListItemAvatar>
                  <Avatar>MK</Avatar>
                </ListItemAvatar>
                <ListItemText primary="Mike Keel" secondary="History Quiz - 3 hours ago" />
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherDashboard;
