import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, CssBaseline, Menu, MenuItem, IconButton, Stack } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationBell from './NotificationBell';
import { useTranslation } from 'react-i18next';
import { Outlet, useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import Footer from './Footer';

const drawerWidth = 240;

const Layout = () => {
  const { user, logout } = useAuth();
  const { i18n, t } = useTranslation();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const menuOpen = Boolean(anchorEl);
  const handleLangClick = (event) => setAnchorEl(event.currentTarget);
  const handleLangClose = (lng) => {
    setAnchorEl(null);
    if (lng) {
      i18n.changeLanguage(lng);
      try { localStorage.setItem('lng', lng); } catch {}
    }
  };
  const navigate = useNavigate();
  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Auto-close sidebar on route change for a cleaner UX
  React.useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const navLinks = React.useMemo(() => ([
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/courses', label: 'Courses' },
    { to: '/calendar', label: 'Calendar' },
    { to: '/messages', label: 'Messages' },
  ]), []);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: 'linear-gradient(90deg, #0d47a1, #1976d2)' }}>
        <Toolbar>
          {user && (
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)} sx={{ mr: 1 }}>
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" noWrap component="div" sx={{ mr: 2 }}>
            {t('appTitle')} {user?.role ? `- ${user.role.toUpperCase()} PORTAL` : ''}
          </Typography>
          <Stack direction="row" spacing={1} sx={{
            flexGrow: 1,
            '& a': {
              color: 'common.white',
              textDecoration: 'none',
              padding: '6px 10px',
              borderRadius: 1,
              transition: 'all .2s ease',
              opacity: 0.9
            },
            '& a:hover': {
              backgroundColor: 'primary.dark',
              opacity: 1,
              transform: 'translateY(-1px)'
            }
          }}>
            {navLinks.map((l) => (
              <Button key={l.to} component={RouterLink} to={l.to} color="inherit" sx={{
                fontWeight: location.pathname === l.to ? 700 : 500,
                borderBottom: location.pathname === l.to ? '2px solid rgba(255,255,255,0.9)' : '2px solid transparent'
              }}>
                {l.label}
              </Button>
            ))}
          </Stack>
          <NotificationBell />
          <IconButton color="inherit" onClick={handleLangClick} aria-controls={menuOpen ? 'lang-menu' : undefined} aria-haspopup="true" aria-expanded={menuOpen ? 'true' : undefined}>
            <TranslateIcon />
          </IconButton>
          <Menu id="lang-menu" anchorEl={anchorEl} open={menuOpen} onClose={() => handleLangClose()}>
            <MenuItem onClick={() => handleLangClose('en')}>English</MenuItem>
            <MenuItem onClick={() => handleLangClose('fr')}>Français</MenuItem>
          </Menu>
          {user ? (
            <>
              <Typography variant="subtitle1" sx={{ mr: 2 }}>
                {user.full_name}
              </Typography>
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate('/login')}>Login</Button>
              <Button color="inherit" onClick={() => navigate('/landing')}>Landing</Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      
      {user && (
        <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} temporary />
      )}

      <Box component="main" sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
        <Toolbar />
        <Outlet />
        <Box sx={{ mt: 'auto' }}>
          <Footer />
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
