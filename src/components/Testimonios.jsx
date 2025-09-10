import { Box, Typography, Container, Grid, useTheme, Paper } from '@mui/material';
import { motion } from 'framer-motion';

const testimonios = [
  {
    nombre: 'BZR Lacroze',
    texto: 'Desde el primer día nos dimos cuenta que habíamos hecho un cambio excelente. Un sistema fácil de usar, información fácil de leer, pasos simples para la operatoria diaria del local. El servicio de atención al cliente es rápido, comprometido siempre con las consultas y los temas planteados. ¡Sin duda lo recomendamos!'
  },
  {
    nombre: 'Caroline Secchiari',
    texto: 'Excelente sistema, fácil de usar, muy completo y lo más importante es que si hay un problema te lo tratan de solucionar lo más pronto posible. ¡Sigan así!'
  },
  {
    nombre: 'Lucas Vieiro Cobas',
    texto: 'Sistema muy completo, intuitivo y fácil de usar, la mesa de ayuda es cordial y te sacan del apuro en caso que tengas alguna duda o inconveniente. El sistema está funcionando muy estable. ¡Lo recomiendo sin lugar a dudas!'
  },
  {
    nombre: 'Almacén Cafetero',
    texto: 'Muy buen programa, tiene muchas funciones, se vincula bien con Mercado Libre y con AFIP. El soporte técnico es excelente, te responden rápido y con toda la información! Recomiendo.'
  },
  {
    nombre: 'Rita Gallo',
    texto: 'Estoy usando el sistema, hasta el momento estoy muy conforme. Lo que más me gusta es que leen las inquietudes y trabajan en forma constante en actualizaciones agregando opciones y herramientas que agilizan la venta y el orden. ¡ME GUSTA MUCHO, LO RECOMIENDO 100%!'
  },
];

function Testimonios() {
  const theme = useTheme();
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, background: theme.palette.background.default }}>
      <Container maxWidth="md">
        <Typography variant="h2" fontWeight={700} align="center" gutterBottom color={theme.palette.primary.main}>
          Lo que opinan nuestros clientes
        </Typography>
        <Grid container spacing={4} justifyContent="center" alignItems="stretch" sx={{ mt: 2 }}>
          {testimonios.map((t, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <Paper
                component={motion.div}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                elevation={4}
                sx={{ p: 3, height: '100%', borderRadius: theme.shape.borderRadius, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'white' }}
              >
                <Typography variant="body1" sx={{ mb: 2, color: theme.palette.text.primary, fontStyle: 'italic' }}>
                  “{t.texto}”
                </Typography>
                <Typography variant="subtitle2" fontWeight={700} color={theme.palette.primary.main} align="right">
                  — {t.nombre}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Testimonios;
