
import { Box, Typography, Container, useTheme, Chip } from '@mui/material';
import { motion } from 'framer-motion';

const rubros = [
  'Casas de repuestos',
  'Ferreterías',
  'Electrónica',
  'Máquinas y herramientas',
  'Pinturerías',
  'Supermercados',
  'Indumentaria',
  'Papelerías',
  'Baterías',
  'Neumáticos',
  'Agrícolas',
  'Lubricentros',
  'Decoración',
  'y muchos más...'
];



function Rubros() {
  const theme = useTheme();
  // Animación flotante para cada rubro
  const floatVariants = {
    animate: (i) => ({
      y: [0, -10, 0, 10, 0],
      x: [0, 10 * ((i % 2) ? 1 : -1), 0, -10 * ((i % 2) ? 1 : -1), 0],
      transition: {
        duration: 5 + (i % 3),
        repeat: Infinity,
        ease: 'easeInOut',
        delay: i * 0.2,
      },
    }),
  };
  return (
    <Box
      id="rubros"
      sx={{
        py: { xs: 8, md: 12 },
        background: 'none',
        position: 'relative',
        zIndex: 1,
        minHeight: 340,
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h2"
          fontWeight={800}
          align="center"
          gutterBottom
          sx={{
            color: theme.palette.primary.main,
            letterSpacing: 0.5,
          }}
        >
          Una herramienta completa para tu comercio
        </Typography>
        <Typography
          align="center"
          color={theme.palette.text.secondary}
          sx={{ mb: 6, fontSize: { xs: 18, md: 20 }, maxWidth: 600, mx: 'auto' }}
        >
          Nuestro software se adapta a todo tipo de rubros y negocios:
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 2.5,
            minHeight: 180,
            position: 'relative',
          }}
        >
          {rubros.map((rubro, i) => (
            <motion.div
              key={rubro}
              custom={i}
              variants={floatVariants}
              animate="animate"
              style={{ display: 'inline-block' }}
            >
              <Chip
                label={rubro}
                sx={{
                  fontWeight: 600,
                  fontSize: 16,
                  px: 2.5,
                  py: 1.2,
                  borderRadius: 3,
                  color: theme.palette.primary.main,
                  background: theme.palette.secondary.main + '22',
                  boxShadow: '0 2px 8px 0 rgba(0,198,255,0.08)',
                  border: `1.5px solid ${theme.palette.secondary.main}`,
                  m: 0.5,
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  '&:hover': {
                    background: theme.palette.secondary.main + '44',
                  },
                }}
              />
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default Rubros;
