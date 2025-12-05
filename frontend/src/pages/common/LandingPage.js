import React from 'react';
import { Box, Typography, Button, Container, Grid, Card, CardContent, AppBar, Toolbar, IconButton, Stack, Paper, Avatar, TextField } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { Link as RouterLink } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import ModalVideo from 'react-modal-video';
import 'react-modal-video/css/modal-video.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const features = [
  'Course Management','Assignment Tracking','Quiz Management','Video Lectures','Live Classes','Gamification',
  'Multilingual Support','Analytics Dashboard','Staff Management','Teacher Profiles','Student Profiles','Progress Tracking',
  'Payment Integration','Messaging','Calendar/Events','Notifications','File Uploads','API Access','Reports & Certificates','Community Forum'
];

const LandingPage = ({ toggleMode, mode }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isOpen, setOpen] = React.useState(false);
  // Basic SEO meta updates
  React.useEffect(() => {
    document.title = 'LMS — Learn, Teach, and Grow';
    const setMeta = (selector, content, attr = 'content') => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, content);
    };
    setMeta('meta[name="description"]', 'A modern LMS with courses, assignments, quizzes, videos, live classes, messaging, analytics and more.');
    setMeta('meta[property="og:title"]', 'LMS — Learn, Teach, and Grow', 'content');
    setMeta('meta[property="og:description"]', 'Explore courses, track progress, and engage with an interactive learning platform.', 'content');
  }, []);

  // Parallax for hero illustration
  const refHero = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: refHero, offset: ["start start", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <Box sx={{ bgcolor: 'background.default' }}>
      {/* Sticky Header */}
      <AppBar position="sticky" elevation={0} sx={{
        background: 'linear-gradient(90deg, #54c1ff, #1976d2)',
        color: 'common.white'
      }}>
        <Toolbar>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1 }}>
            <Avatar sx={{ bgcolor: 'primary.contrastText', color: 'primary.main' }}>L</Avatar>
            <Typography variant="h6">LMS</Typography>
          </Stack>
          <Stack direction={{ xs:'column', md:'row' }} spacing={1} sx={{
            '& a': { color: 'common.white', textDecoration: 'none', padding: '6px 10px', borderRadius: 1, transition: 'all .2s ease' },
            '& a:hover': { bgcolor: 'primary.dark', transform: 'translateY(-1px)' }
          }}>
            <Button color="inherit" component={RouterLink} to="/">Home</Button>
            <Button color="inherit" component={RouterLink} to="/courses">Courses</Button>
            <Button color="inherit" href="#about">About</Button>
            <Button color="inherit" href="#contact">Contact</Button>
            <Button color="inherit" component={RouterLink} to="/login">Login / Sign Up</Button>
          </Stack>
          <IconButton aria-label="toggle dark mode" color="inherit" onClick={toggleMode} sx={{ ml: 1 }}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <Button variant="contained" color="secondary" sx={{ ml: 2 }} component={RouterLink} to="/login">Get Started</Button>
        </Toolbar>
      </AppBar>

      {/* Hero */}
      <Box sx={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #87CEEB 0%, #CDEED1 100%)',
        display: 'flex', alignItems: 'center'
      }} ref={refHero}>
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Typography variant="h2" sx={{ fontWeight: 700, mb: 2, color: 'primary.dark' }}>
                  Learn, Teach, and Grow
                </Typography>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
                  <Typography variant="h6" sx={{ color: 'text.secondary', mb: 3 }}>
                    A modern LMS with animations, multilingual, and powerful tools.
                  </Typography>
                </motion.div>
                <Stack direction="row" spacing={2}>
                  <Button variant="contained" color="primary" component={RouterLink} to="/login" sx={{
                    boxShadow: 4,
                    transition: 'transform .2s ease, box-shadow .2s ease',
                    '&:hover': { transform: 'translateY(-2px)', boxShadow: 8 }
                  }}>Get Started</Button>
                  <Button variant="outlined" color="primary" onClick={() => navigate('/courses')} sx={{
                    transition: 'transform .2s ease', '&:hover': { transform: 'translateY(-2px)' }
                  }}>Browse Courses</Button>
                </Stack>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div style={{ y: yParallax }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
                <Paper sx={{ height: 320, bgcolor: 'common.white', boxShadow: 6, borderRadius: 2 }}>
                  {/* Placeholder hero image/illustration */}
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Grid (20) */}
      <Container sx={{ py: 8 }} id="about">
        <Typography variant="h4" sx={{ mb: 4, textAlign: 'center' }}>Key Features</Typography>
        <Grid container spacing={2}>
          {features.map((f, i) => (
            <Grid item xs={12} sm={6} md={3} key={f}>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.03 }}>
                <Card sx={{ transition: 'all .2s ease', '&:hover': { boxShadow: 6, transform: 'translateY(-2px)', bgcolor: 'action.hover' } }}>
                  <CardContent>
                    <Typography variant="subtitle1" fontWeight={600}>{f}</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* How It Works timeline */}
      <Container sx={{ py: 8 }} id="popular">
        <Typography variant="h4" sx={{ mb: 4, textAlign: 'center' }}>How It Works</Typography>
        {['Sign Up','Enroll','Learn','Track','Get Feedback'].map((step, idx) => (
          <motion.div key={step} initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Typography variant="h6">{step}</Typography>
              <Typography variant="body2" color="text.secondary">Brief description of {step.toLowerCase()} process.</Typography>
            </Paper>
          </motion.div>
        ))}
      </Container>

      {/* Popular courses carousel (simple auto-slide) */}
      <Container sx={{ py: 8 }} id="newsletter">
        <Typography variant="h4" sx={{ mb: 3 }}>Popular Courses</Typography>
        <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 2500 }} pagination={{ clickable: true }} slidesPerView={1} breakpoints={{ 600: { slidesPerView: 2 }, 900: { slidesPerView: 3 } }}>
          {[1,2,3,4,5,6].map((n) => (
            <SwiperSlide key={n}>
              <motion.div whileHover={{ scale: 1.03 }}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle1">Course {n}</Typography>
                    <Typography variant="body2" color="text.secondary">Short description goes here.</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>

      {/* Testimonials & Video demo (lightbox placeholder) */}
      <Container sx={{ py: 8 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 2 }}>Testimonials</Typography>
            {[1,2,3].map((tId) => (
              <motion.div key={tId} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}>
                <Paper sx={{ p: 2, mb: 2 }}>
                  <Typography variant="subtitle1">User {tId}</Typography>
                  <Typography variant="body2" color="text.secondary">Great platform, very intuitive and engaging!</Typography>
                </Paper>
              </motion.div>
            ))}
          </Grid>
          <Grid item xs={12} md={6} id="contact">
            <Typography variant="h4" sx={{ mb: 2 }}>Video Demo</Typography>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <Paper sx={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Button variant="contained" onClick={() => setOpen(true)}>Play Video</Button>
              </Paper>
              <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId='dQw4w9WgXcQ' onClose={() => setOpen(false)} />
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Counters */}
      <Container sx={{ py: 8 }}>
        <Grid container spacing={2}>
          {[
            { label: 'Students', value: 12000 },
            { label: 'Teachers', value: 350 },
            { label: 'Courses', value: 980 }
          ].map((c) => (
            <Grid item xs={12} md={4} key={c.label}>
              <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}>
                <AnimatedCounter target={c.value} label={c.label} />
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Newsletter */}
      <Container sx={{ py: 8 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Join our newsletter</Typography>
            <Stack direction={{ xs:'column', sm:'row' }} spacing={2}>
              <TextField fullWidth label="Email" variant="outlined" sx={{
                transition: 'box-shadow .2s ease', '&:hover': { boxShadow: 2 }
              }} />
              <Button variant="contained">Subscribe</Button>
            </Stack>
          </Paper>
        </motion.div>
      </Container>

      {/* Floating CTA */}
      <Button variant="contained" color="secondary" component={RouterLink} to="/login" sx={{
        position: 'fixed', right: 24, bottom: 24, boxShadow: 6,
        transition: 'transform .2s ease', '&:hover': { transform: 'translateY(-2px)' }
      }}>Sign Up Now</Button>

      {/* Quick Navigation */}
      <Box role="navigation" aria-label="Quick section navigation" sx={{
        position: 'fixed', left: 24, top: '40%', display: { xs: 'none', md: 'flex' }, flexDirection: 'column', gap: 1
      }}>
        {[
          { label: 'Features', href: '#about' },
          { label: 'Courses', href: '#popular' },
          { label: 'Contact', href: '#contact' },
          { label: 'Newsletter', href: '#newsletter' },
        ].map((item) => (
          <Button key={item.label} variant="outlined" color="primary" href={item.href} aria-label={`Go to ${item.label}`}
            sx={{ transition: 'transform .2s ease', '&:hover': { transform: 'translateY(-2px)' } }}>
            {item.label}
          </Button>
        ))}
      </Box>
    </Box>
  );
};

export default LandingPage;

// Helpers
function AnimatedCounter({ target, label }) {
  const [val, setVal] = React.useState(0);
  const ref = React.useRef(null);
  React.useEffect(() => {
    let start = 0;
    const duration = 1200;
    const startTs = performance.now();
    const tick = (ts) => {
      const p = Math.min(1, (ts - startTs) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.floor(start + (target - start) * eased);
      setVal(next);
      if (p < 1) requestAnimationFrame(tick);
    };
    const r = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(r);
  }, [target]);
  return (
    <Paper sx={{ p: 3, textAlign: 'center' }} ref={ref}>
      <Typography variant="h3" color="primary.main">{val.toLocaleString()}</Typography>
      <Typography variant="subtitle1">{label}</Typography>
    </Paper>
  );
}

