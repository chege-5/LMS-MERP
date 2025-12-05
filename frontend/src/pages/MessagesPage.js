import React, { useState } from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, TextField, IconButton, Avatar, Divider, Stack, Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useSnackbar } from 'notistack';

const MessagesPage = () => {
  const [conversations] = useState([
    { id: 1, name: 'Alice Doe' },
    { id: 2, name: 'John Smith' },
  ]);
  const [activeId, setActiveId] = useState(1);
  const [messages, setMessages] = useState([
    { from: 'Alice', text: 'Hi! Are you ready for the quiz?' },
    { from: 'You', text: 'Almost, finishing up the last module.' }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const { enqueueSnackbar } = useSnackbar();

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: 'You', text: input }]);
    setInput('');
    enqueueSnackbar('Message sent', { variant: 'info' });
  };

  const onInputChange = (e) => {
    setInput(e.target.value);
    setTyping(true);
    clearTimeout(window.__typingTimer);
    window.__typingTimer = setTimeout(() => setTyping(false), 800);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Messages</Typography>
      <Stack direction="row" spacing={2}>
        <Paper sx={{ p: 2, width: 260, height: 420, overflow: 'auto' }}>
          <List>
            {conversations.map((c) => (
              <ListItem key={c.id} button selected={c.id === activeId} onClick={() => setActiveId(c.id)}>
                <Avatar sx={{ mr: 1 }}>{c.name.charAt(0)}</Avatar>
                <ListItemText primary={c.name} />
              </ListItem>
            ))}
          </List>
        </Paper>
        <Paper sx={{ p: 2, flexGrow: 1, height: 420, display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
            <List>
              {messages.map((m, idx) => (
                <ListItem key={idx} sx={{ justifyContent: m.from === 'You' ? 'flex-end' : 'flex-start' }}>
                  {m.from !== 'You' && <Avatar sx={{ mr: 1 }}>{m.from.charAt(0)}</Avatar>}
                  <Paper sx={{ p: 1.2, bgcolor: m.from === 'You' ? 'primary.light' : 'grey.100', color: m.from === 'You' ? 'common.white' : 'text.primary' }}>
                    <ListItemText primary={m.text} />
                  </Paper>
                </ListItem>
              ))}
            </List>
            {typing && (
              <Box sx={{ display: 'flex', alignItems: 'center', pl: 1, pb: 1 }}>
                <Avatar sx={{ mr: 1 }}>A</Avatar>
                <Paper sx={{ px: 1.5, py: 0.75, bgcolor: 'grey.100' }}>
                  <Typography variant="caption">Typing...</Typography>
                </Paper>
              </Box>
            )}
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box display="flex" alignItems="center" gap={1}>
            <Button variant="outlined" component="label">Attach
              <input hidden type="file" onChange={(e) => setAttachment(e.target.files?.[0] || null)} />
            </Button>
            <TextField value={input} onChange={onInputChange} fullWidth placeholder="Type a message..." />
            <IconButton color="primary" onClick={sendMessage}><SendIcon /></IconButton>
          </Box>
        </Paper>
      </Stack>
    </Box>
  );
};

export default MessagesPage;
