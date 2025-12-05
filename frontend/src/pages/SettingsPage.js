import React from 'react';
import { Box, Typography, Paper, FormControlLabel, Switch, Divider } from '@mui/material';

const SettingsPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Admin Settings</Typography>
      <Paper sx={{ p: 3 }}>
        <FormControlLabel control={<Switch defaultChecked />} label="Enable course self-enrollment" />
        <Divider sx={{ my: 2 }} />
        <FormControlLabel control={<Switch />} label="Enable email notifications" />
      </Paper>
    </Box>
  );
};

export default SettingsPage;
