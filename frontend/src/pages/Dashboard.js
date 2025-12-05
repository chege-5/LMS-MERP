import React, { useEffect, useState } from 'react';
import { Typography, Grid, Paper, Card, CardContent, CardActions, Button } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { getCourses } from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses", error);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        {/* Stats Section */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 140 }}>
            <Typography component="h2" variant="h6" color="primary" gutterBottom>
              Points
            </Typography>
            <Typography component="p" variant="h4">
              {user?.points || 0}
            </Typography>
            <Typography color="text.secondary" sx={{ flex: 1 }}>
              Total Gamification Points
            </Typography>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
            <Typography component="h2" variant="h6" color="primary" gutterBottom>
              Recent Activity
            </Typography>
            <Typography>
              No recent activity to show.
            </Typography>
          </Paper>
        </Grid>

        {/* Course List */}
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
            Available Courses
          </Typography>
          <Grid container spacing={3}>
            {courses.map((course) => (
              <Grid item xs={12} sm={6} md={4} key={course.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h5" component="div">
                      {course.title}
                    </Typography>
                    <Typography sx={{ mb: 1.5 }} color="text.secondary">
                      Instructor ID: {course.teacher_id}
                    </Typography>
                    <Typography variant="body2">
                      {course.description}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">View Course</Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
            {courses.length === 0 && (
              <Grid item xs={12}>
                <Typography>No courses available yet.</Typography>
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};

export default Dashboard;
