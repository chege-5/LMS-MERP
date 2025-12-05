import React from 'react';
import { Box, Typography, Grid, Card, CardContent } from '@mui/material';

const StaffDashboard = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Staff Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Support Tickets</Typography>
              <Typography variant="h3">7</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Pending Verifications</Typography>
              <Typography variant="h3">12</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Refund Requests</Typography>
              <Typography variant="h3">2</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StaffDashboard;
