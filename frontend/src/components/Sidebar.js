import React from 'react';
import { 
  Drawer, List, ListItem, ListItemIcon, ListItemText, 
  Toolbar, Divider, Box 
} from '@mui/material';
import { 
  Dashboard as DashboardIcon, 
  School as SchoolIcon, 
  Person as PersonIcon, 
  CalendarToday as CalendarIcon, 
  Message as MessageIcon,
  Settings as SettingsIcon,
  LibraryBooks as LibraryIcon,
  Assignment as AssignmentIcon,
  Quiz as QuizIcon,
  EmojiEvents as EmojiEventsIcon,
  Leaderboard as LeaderboardIcon,
  Payments as PaymentsIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const drawerWidth = 240;

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    // Teacher-only
    ...(user?.role === 'teacher' || user?.role === 'admin' ? [
      { text: 'Course Catalog', icon: <LibraryIcon />, path: '/courses' },
    ] : []),
    // Student common
    { text: 'My Courses', icon: <SchoolIcon />, path: '/my-courses' },
    { text: 'Assignments', icon: <AssignmentIcon />, path: '/assignments' },
    { text: 'Quizzes', icon: <QuizIcon />, path: '/quizzes' },
    { text: 'Badges', icon: <EmojiEventsIcon />, path: '/badges' },
    { text: 'Leaderboard', icon: <LeaderboardIcon />, path: '/leaderboard' },
    { text: 'Payments', icon: <PaymentsIcon />, path: '/payments' },
    // Common
    { text: 'Calendar', icon: <CalendarIcon />, path: '/calendar' },
    { text: 'Messages', icon: <MessageIcon />, path: '/messages' },
    { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
  ];

  if (user?.role === 'admin') {
    menuItems.push({ text: 'Settings', icon: <SettingsIcon />, path: '/settings' });
  }
  if (user?.role === 'staff' || user?.role === 'admin') {
    menuItems.push({ text: 'Staff Dashboard', icon: <DashboardIcon />, path: '/staff' });
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto' }}>
        <List>
          {menuItems.map((item) => (
            <ListItem 
              button 
              key={item.text} 
              onClick={() => navigate(item.path)}
              selected={location.pathname === item.path}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: 'primary.light',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.main',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ color: location.pathname === item.path ? 'white' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
        <Divider />
      </Box>
    </Drawer>
  );
};

export default Sidebar;
