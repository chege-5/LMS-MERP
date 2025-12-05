import { createTheme } from '@mui/material/styles';

// Factory to create theme for light/dark modes
export function getTheme(mode = 'light') {
  const isDark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: {
        main: '#0D47A1',
        light: '#1976D2',
        dark: '#0A367A',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#64B5F6',
        light: '#90CAF9',
        dark: '#42A5F5',
        contrastText: '#0D47A1',
      },
      background: isDark
        ? { default: '#0B1E33', paper: '#10263F' }
        : { default: '#FFFFFF', paper: '#FFFFFF' },
      text: isDark
        ? { primary: '#EAF2FF', secondary: '#C7D6EB' }
        : { primary: '#0D1B2A', secondary: '#1B263B' },
      divider: isDark ? '#17334D' : '#E3F2FD',
      success: { main: '#64B5F6' },
      warning: { main: '#1976D2' },
      error: { main: '#0D47A1' },
      info: { main: '#64B5F6' },
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontSize: '2.4rem', fontWeight: 700 },
      h2: { fontSize: '2rem', fontWeight: 700 },
      h3: { fontSize: '1.6rem', fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '*, *::before, *::after': { boxSizing: 'border-box' },
          html: { scrollBehavior: 'smooth' },
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            transition: 'transform 120ms ease, box-shadow 120ms ease, background-color 120ms ease',
            ':hover': {
              transform: 'translateY(-1px)',
              boxShadow: isDark
                ? '0 6px 18px rgba(13, 71, 161, 0.35)'
                : '0 6px 18px rgba(13, 71, 161, 0.25)'
            }
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            transition: 'transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease',
            boxShadow: isDark
              ? '0 4px 14px rgba(0,0,0,0.5)'
              : '0 4px 14px rgba(13, 71, 161, 0.08)',
            ':hover': {
              transform: 'translateY(-2px)',
              boxShadow: isDark
                ? '0 10px 24px rgba(0,0,0,0.6)'
                : '0 10px 24px rgba(13, 71, 161, 0.15)'
            }
          }
        }
      },
      MuiAppBar: {
        styleOverrides: {
          colorPrimary: {
            backgroundImage: 'linear-gradient(90deg, #0D47A1 0%, #1976D2 100%)'
          }
        }
      }
    }
  });
}

export default getTheme('light');
