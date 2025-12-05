import React, { useState } from 'react';
import { 
  Box, Typography, Tabs, Tab, Paper, List, ListItem, ListItemText, 
  ListItemIcon, Divider, Button, Accordion, AccordionSummary, AccordionDetails 
} from '@mui/material';
import { 
  PlayCircleOutline, Assignment, Quiz, ExpandMore, Download 
} from '@mui/icons-material';
import { YouTubeEmbed } from '../components/VideoEmbed';

const CourseDetail = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box>
      {/* Course Header */}
      <Paper sx={{ p: 4, mb: 3, bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="h3" gutterBottom>Introduction to Poetry</Typography>
        <Typography variant="h6">Instructor: John Keating</Typography>
        <Typography variant="body1" sx={{ mt: 2, maxWidth: '800px' }}>
          Dive deep into the world of poetry. Learn about rhythm, meter, rhyme schemes, and how to analyze famous works from Shakespeare to Frost.
        </Typography>
        <Button variant="contained" color="secondary" sx={{ mt: 3 }}>
          Continue Learning
        </Button>
      </Paper>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="course tabs">
          <Tab label="Modules" />
          <Tab label="Assignments" />
          <Tab label="Grades" />
          <Tab label="Discussions" />
        </Tabs>
      </Box>

      {/* Tab Panels */}
      <Box sx={{ p: 3 }}>
        {tabValue === 0 && (
          <Box>
            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">Week 1: Understanding Meter</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  <ListItem>
                    <ListItemIcon><PlayCircleOutline color="primary" /></ListItemIcon>
                    <ListItemText primary="Lecture 1.1: What is Iambic Pentameter?" secondary="Video - 15 mins" />
                  </ListItem>
                  <Box sx={{ my: 2 }}>
                    <YouTubeEmbed videoId="4p6QmQh2P08" />
                  </Box>
                  <ListItem button>
                    <ListItemIcon><PlayCircleOutline color="primary" /></ListItemIcon>
                    <ListItemText primary="Lecture 1.2: Trochaic and Anapestic" secondary="Video - 20 mins" />
                  </ListItem>
                  <ListItem button>
                    <ListItemIcon><Download /></ListItemIcon>
                    <ListItemText primary="Reading Material: Shakespeare's Sonnets" secondary="PDF - 2.5 MB" />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
            
            <Accordion sx={{ mt: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">Week 2: Rhyme Schemes</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  <ListItem button>
                    <ListItemIcon><PlayCircleOutline color="primary" /></ListItemIcon>
                    <ListItemText primary="Lecture 2.1: AABB, ABAB, and more" secondary="Video - 18 mins" />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
          </Box>
        )}

        {tabValue === 1 && (
          <List>
            <ListItem sx={{ bgcolor: 'background.paper', mb: 1, borderRadius: 1 }}>
              <ListItemIcon><Assignment color="secondary" /></ListItemIcon>
              <ListItemText 
                primary="Write a Sonnet" 
                secondary="Due: Dec 15, 2025 | 100 Points" 
              />
              <Button variant="outlined">Submit</Button>
            </ListItem>
            <ListItem sx={{ bgcolor: 'background.paper', mb: 1, borderRadius: 1 }}>
              <ListItemIcon><Quiz color="secondary" /></ListItemIcon>
              <ListItemText 
                primary="Mid-term Quiz" 
                secondary="Due: Dec 20, 2025 | 50 Points" 
              />
              <Button variant="outlined">Start Quiz</Button>
            </ListItem>
          </List>
        )}

        {tabValue === 2 && (
          <Typography>Grades content placeholder...</Typography>
        )}
      </Box>
    </Box>
  );
};

export default CourseDetail;
