
import { Box, Typography, IconButton, Container, useTheme } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const benefits = [
  {
    title: 'Agiliza tus ventas',
    desc: 'Procesa transacciones de manera rápida y segura, mejorando la experiencia de tus clientes.',
  },
  {
    title: 'Toma mejores decisiones',
    desc: 'Accede a reportes detallados para analizar el rendimiento de tu negocio y optimizar tus estrategias.',
  },
  {
    title: 'Administra desde cualquier lugar',
    desc: 'Gestiona tu punto de venta desde la nube, con acceso seguro y disponible 24/7.',
  },
  {
    title: 'Soporte personalizado',
    desc: 'Recibe atención y ayuda directa de nuestro equipo ante cualquier duda o inconveniente.',
  },
  {
    title: 'Actualizaciones automáticas',
    desc: 'Disfruta de mejoras y nuevas funciones sin preocuparte por instalaciones manuales.',
  },
];


import React from 'react';

function Benefits() {
  const theme = useTheme();
  const [index, setIndex] = React.useState(0);

  // Autoavance
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev === benefits.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => setIndex((prev) => (prev === 0 ? benefits.length - 1 : prev - 1));
  const handleNext = () => setIndex((prev) => (prev === benefits.length - 1 ? 0 : prev + 1));

  return (
  <Box component="section" id="benefits" sx={{ py: 8, backgroundColor: theme.palette.background.paper }}>
      <Container maxWidth="sm" sx={{ position: 'relative' }}>
        <Typography variant="h2" fontWeight={800} gutterBottom align="center" sx={{ color: theme.palette.primary.main }}>
          Beneficios para tu negocio
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 6 }}>
          <IconButton onClick={handlePrev} sx={{ mr: 2, bgcolor: '#fff', boxShadow: 1 }}>
            <ArrowBackIosNewIcon sx={{ color: theme.palette.primary.main }} />
          </IconButton>
          <Box sx={{ width: '100%', maxWidth: 480, minHeight: 260, position: 'relative' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5 }}
                style={{ position: 'absolute', width: '100%' }}
              >
                <Box
                  sx={{
                    p: 5,
                    background: 'rgba(255,255,255,0.97)',
                    borderRadius: 4,
                    boxShadow: '0 8px 32px 0 rgba(26,35,126,0.13)',
                    border: `2px solid ${theme.palette.primary.light}`,
                    textAlign: 'center',
                    minHeight: 220,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="h3" fontWeight={800} gutterBottom sx={{ color: theme.palette.primary.main, mb: 2 }}>
                    {benefits[index].title}
                  </Typography>
                  <Typography variant="body1" color={theme.palette.text.secondary} sx={{ fontSize: 19, fontWeight: 500 }}>
                    {benefits[index].desc}
                  </Typography>
                </Box>
              </motion.div>
            </AnimatePresence>
          </Box>
          <IconButton onClick={handleNext} sx={{ ml: 2, bgcolor: '#fff', boxShadow: 1 }}>
            <ArrowForwardIosIcon sx={{ color: theme.palette.primary.main }} />
          </IconButton>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          {benefits.map((_, i) => (
            <Box
              key={i}
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                mx: 0.7,
                background: i === index ? theme.palette.primary.main : theme.palette.primary.light,
                opacity: i === index ? 1 : 0.4,
                transition: 'background 0.2s',
              }}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default Benefits;
