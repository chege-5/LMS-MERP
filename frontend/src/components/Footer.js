import React from 'react';
import { Box, Typography, Stack, Link as MuiLink, Grid, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'common.white', py: 4, px: 3, mt: 6 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ mb: 1 }}>Quick Links</Typography>
          <Stack spacing={0.5}>
            {['Home','Courses','About','Contact','FAQ','Privacy Policy','Terms'].map((l) => (
              <MuiLink key={l} href="#" color="inherit" underline="hover">{l}</MuiLink>
            ))}
          </Stack>
        </Grid>
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ mb: 1 }}>Follow Us</Typography>
          <Stack direction="row" spacing={1}>
            {[<FacebookIcon />, <TwitterIcon />, <InstagramIcon />].map((icon, i) => (
              <IconButton key={i} color="inherit" sx={{
                transition: 'transform .2s ease', '&:hover': { transform: 'scale(1.1) rotate(3deg)' }
              }}>
                {icon}
              </IconButton>
            ))}
          </Stack>
        </Grid>
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ mb: 1 }}>Contact</Typography>
          <Typography variant="body2">123 Learning Ave, Knowledge City</Typography>
          <Typography variant="body2">support@lms.example</Typography>
          <Typography variant="body2">+1 (555) 123-4567</Typography>
        </Grid>
      </Grid>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'flex-start', sm: 'center' }} justifyContent="space-between" sx={{ mt: 3 }}>
        <Typography variant="body2">© {new Date().getFullYear()} LMS. All rights reserved.</Typography>
        <Stack direction="row" spacing={2}>
          <MuiLink href="#" color="inherit" underline="hover">Privacy</MuiLink>
          <MuiLink href="#" color="inherit" underline="hover">Terms</MuiLink>
          <MuiLink href="#" color="inherit" underline="hover">Contact</MuiLink>
        </Stack>
      </Stack>
    </Box>
  );
};

export default Footer;
