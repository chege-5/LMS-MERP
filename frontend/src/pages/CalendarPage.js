import React, { useMemo, useState } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { Box, Paper, Typography } from '@mui/material';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = { 'en-US': require('date-fns/locale/en-US') };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek: () => startOfWeek(new Date()), getDay, locales });

const CalendarPage = () => {
  const [events] = useState([
    { title: 'Assignment: Poetry Analysis', start: new Date(), end: new Date(new Date().getTime() + 60*60*1000) },
    { title: 'Live Lecture: Meter & Rhyme', start: new Date(new Date().setDate(new Date().getDate()+1)), end: new Date(new Date().setDate(new Date().getDate()+1)) }
  ]);

  const components = useMemo(() => ({
    event: ({ event }) => (
      <div style={{ padding: '2px 6px' }}>
        <Typography variant="caption" color="primary.contrastText">{event.title}</Typography>
      </div>
    )
  }), []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Calendar</Typography>
      <Paper sx={{ p: 2 }}>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 520 }}
          components={components}
        />
      </Paper>
    </Box>
  );
};

export default CalendarPage;
