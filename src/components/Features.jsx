
import { Box, Typography, Container, useTheme } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { motion } from 'framer-motion';

const features = [
  'Interfaz intuitiva y amigable',
  'Control de inventario en tiempo real',
  'Reportes de ventas y estadísticas avanzadas',
  'Gestión de clientes y fidelización',
  'Compatible con impresoras de tickets y lectores de código de barras',
  'Soporte técnico personalizado',
];


function Features() {
  const theme = useTheme();
  return (
    <Box
      component="section"
      id="features"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.gradients.primary,
        position: 'relative',
        zIndex: 1,
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h2"
          fontWeight={800}
          align="center"
          gutterBottom
          sx={{
            color: '#fff',
            textShadow: '0 2px 12px rgba(26,35,126,0.18)',
            letterSpacing: 0.5,
          }}
        >
          ¿Por qué elegir Elementor POS?
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: { xs: 3, md: 4 },
            mt: 6,
          }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.92)',
                  borderRadius: 5,
                  boxShadow: '0 2px 16px 0 rgba(26,35,126,0.08)',
                  p: 2.5,
                  minHeight: 64,
                  borderLeft: `5px solid ${theme.palette.secondary.main}`,
                  transition: 'box-shadow 0.3s',
                  '&:hover': {
                    boxShadow: '0 8px 32px 0 rgba(0,198,255,0.13)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: theme.palette.secondary.main,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2.5,
                    boxShadow: '0 2px 8px 0 rgba(0,198,255,0.10)',
                  }}
                >
                  <CheckCircleIcon sx={{ color: '#fff', fontSize: 28 }} />
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: theme.palette.primary.main,
                    fontWeight: 700,
                    fontSize: 18,
                  }}
                >
                  {feature}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default Features;
