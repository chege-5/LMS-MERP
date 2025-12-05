import React, { useState } from 'react';
import { IconButton, Badge, Menu, MenuItem, ListItemText } from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { useSnackbar } from 'notistack';

const NotificationBell = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { enqueueSnackbar } = useSnackbar();
  const notifications = [
    { id: 1, text: 'New assignment: Write a Sonnet' },
    { id: 2, text: 'Course update: Poetry module released' },
    { id: 3, text: 'Message from Alice Doe' },
  ];

  const handleOpen = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const previewToast = (text) => enqueueSnackbar(text, { variant: 'info' });

  return (
    <>
      <IconButton color="inherit" aria-label="notifications" onClick={handleOpen}>
        <Badge badgeContent={notifications.length} color="secondary">
          <NotificationsNoneIcon />
        </Badge>
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {notifications.map((n) => (
          <MenuItem key={n.id} onClick={() => previewToast(n.text)}>
            <ListItemText primary={n.text} />
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default NotificationBell;