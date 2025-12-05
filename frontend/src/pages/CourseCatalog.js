import React, { useState, useEffect } from 'react';
import { 
  Grid, Card, CardContent, CardMedia, Typography, CardActions, Button, 
  TextField, InputAdornment, Box, Chip 
} from '@mui/material';
import { motion } from 'framer-motion';
import { Search, AccessTime, Person } from '@mui/icons-material';
import { getCourses } from '../services/api';
import { useSnackbar } from 'notistack';

const CourseCatalog = () => {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { enqueueSnackbar } = useSnackbar();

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

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" gutterBottom>Course Catalog</Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
          Explore our wide range of courses and start learning today.
        </Typography>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search for courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ maxWidth: 600 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredCourses.map((course) => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3 }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="140"
                image={`https://source.unsplash.com/random/400x200?education,${course.id}`}
                alt={course.title}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ mb: 2 }}>
                  <Chip label="Programming" size="small" color="primary" sx={{ mr: 1 }} />
                  <Chip label="Beginner" size="small" variant="outlined" />
                </Box>
                <Typography gutterBottom variant="h5" component="div">
                  {course.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {course.description}
                </Typography>
                <Box display="flex" alignItems="center" color="text.secondary" sx={{ mt: 2 }}>
                  <Person fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="caption" sx={{ mr: 2 }}>Instructor ID: {course.teacher_id}</Typography>
                  <AccessTime fontSize="small" sx={{ mr: 0.5 }} />
                  <Typography variant="caption">10 Weeks</Typography>
                </Box>
              </CardContent>
              <CardActions>
                <Button 
                  size="small" 
                  variant="contained" 
                  fullWidth
                  onClick={() => enqueueSnackbar(`Enrolled to ${course.title}!`, { variant: 'success' })}
                >
                  Enroll Now
                </Button>
                <Button size="small" color="primary">Learn More</Button>
              </CardActions>
            </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CourseCatalog;
