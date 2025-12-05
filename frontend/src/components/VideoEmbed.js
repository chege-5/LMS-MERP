import React from 'react';
import { Box } from '@mui/material';

export const YouTubeEmbed = ({ videoId }) => (
  <Box sx={{ position: 'relative', paddingTop: '56.25%', borderRadius: 2, overflow: 'hidden' }}>
    <iframe
      title="YouTube player"
      width="100%"
      height="100%"
      src={`https://www.youtube.com/embed/${videoId}`}
      style={{ position: 'absolute', top: 0, left: 0, border: 0 }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </Box>
);

export const ZoomEmbed = ({ meetingUrl }) => (
  <Box sx={{ position: 'relative', paddingTop: '56.25%', borderRadius: 2, overflow: 'hidden' }}>
    <iframe
      title="Zoom meeting"
      width="100%"
      height="100%"
      src={meetingUrl}
      style={{ position: 'absolute', top: 0, left: 0, border: 0 }}
    />
  </Box>
);
