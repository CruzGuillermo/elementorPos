import { Typewriter } from 'react-simple-typewriter';
import { Box, Typography, Button, Container, useTheme, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import ParticlesBg from "particles-bg";

function Hero() {
  const theme = useTheme();
  return (
    <Box
      component={motion.section}
      id="hero"
      sx={{
        py: { xs: 8, md: 12 },
        minHeight: '100vh',
        height: '100vh',
        background: 'transparent',
        color: theme.palette.text.primary,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ParticlesBg type="cobweb" bg={true} />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 5, md: 8 }} alignItems="center" justifyContent="center" sx={{ zIndex: 2 }}>
          <Box sx={{ textAlign: { xs: 'center', md: 'left' }, maxWidth: 600, width: '100%' }}>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                mb: 2,
                color: theme.palette.primary.main,
                letterSpacing: 0.5,
                fontSize: { xs: '1.3rem', sm: '1.7rem', md: '2.1rem' },
              }}
            >
              ¿Quieres saber de qué es capaz nuestro software de ventas?
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 3,
                color: 'rgba(55,55,55,0.92)',
                fontWeight: 500,
                fontSize: { xs: '1.05rem', sm: '1.15rem', md: '1.18rem' },
                lineHeight: 1.6,
              }}
            >
              Elementor POS es una solución integral para la gestión de tu negocio: controla ventas, inventario, clientes y facturación electrónica desde cualquier dispositivo.
              Automatiza tareas, genera reportes en tiempo real, accede a estadísticas avanzadas y disfruta de soporte técnico personalizado.
              Nuestro sistema es ideal para comercios, restaurantes, servicios y cualquier rubro que busque eficiencia, seguridad y crecimiento.
              <br /><br />
              Solicita una <b>demo gratis</b> y descubre cómo podemos ayudarte a transformar y potenciar tu negocio con tecnología de punta.
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                color: 'rgba(55,55,55,0.92)',
                fontWeight: 600,
                textShadow: '0 1px 8px rgba(0,0,0,0.13)',
                letterSpacing: 0.1,
                minHeight: 56,
                fontSize: { xs: '1.2rem', sm: '1.5rem', md: '2rem' },
                lineHeight: 1.2,
              }}
            >
              <Typewriter
                words={[
                  'Gestiona ventas, stock y clientes en un solo lugar.',
                  'Convierte tu negocio en una experiencia digital.',
                  'Facturación electrónica fácil y rápida.',
                  'Reportes y estadísticas en tiempo real.',
                  'Optimiza tu inventario y aumenta tus ganancias.',
                  'El sistema POS que impulsa tu crecimiento.',
                  'Compatible con todos los rubros y dispositivos.',
                  'Soporte y actualizaciones automáticas.',
                  'Control total de tu negocio desde cualquier lugar.',
                  'Ideal para comercios, restaurantes, servicios y más.',
                  'Automatiza tareas y reduce errores humanos.',
                  'Acceso seguro y multiusuario para tu equipo.',
                  'Integración con impresoras, lectores y más.',
                  'Soporte técnico personalizado y rápido.',
                  'Tus datos siempre protegidos y en la nube.',
                  '¡Haz crecer tu negocio con tecnología de punta!',
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={38}
                deleteSpeed={22}
                delaySpeed={1800}
              />
            </Typography>
            <Button
              href="#contacto"
              variant="contained"
              size="large"
              color="secondary"
              startIcon={<PlayCircleFilledWhiteIcon />}
              sx={{
                fontWeight: 700,
                px: 5,
                py: 1.7,
                fontSize: '1.18rem',
                borderRadius: 3,
                boxShadow: '0 0 24px 2px #00C6FF44',
                textTransform: 'none',
                transition: 'all 0.2s',
                '&:hover': {
                  boxShadow: '0 0 32px 4px #00C6FF88',
                  transform: 'scale(1.04)',
                },
              }}
              component={motion.a}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
            >
              Solicita una demo
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

export default Hero;





