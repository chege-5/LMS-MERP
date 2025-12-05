import React, { useState } from 'react';
import { Box, Typography, Paper, Grid, TextField, Button, Avatar } from '@mui/material';
import { useSnackbar } from 'notistack';

const ProfilePage = () => {
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const save = () => {
    enqueueSnackbar('Profile updated', { variant: 'success' });
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Profile</Typography>
      <Paper sx={{ p: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Avatar sx={{ width: 120, height: 120, bgcolor: 'primary.main' }}>U</Avatar>
          </Grid>
          <Grid item xs={12} md={9}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} fullWidth />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Bio" value={bio} onChange={(e) => setBio(e.target.value)} fullWidth multiline rows={4} />
              </Grid>
              <Grid item xs={12}>
                <Button variant="contained" onClick={save}>Save Changes</Button>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ProfilePage;
