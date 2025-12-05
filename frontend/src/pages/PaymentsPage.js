import React from 'react';
import { Box, Typography, Paper, Grid, TextField, Button, InputAdornment } from '@mui/material';

const PaymentsPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Payments</Typography>
      <Paper sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField label="Cardholder Name" fullWidth />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Card Number" fullWidth InputProps={{ startAdornment: <InputAdornment position="start">****</InputAdornment> }} />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField label="Expiry" placeholder="MM/YY" fullWidth />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField label="CVV" fullWidth />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained">Pay $49.00</Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default PaymentsPage;
