import { Box, Typography, Container, Grid, useTheme, Paper, Button } from '@mui/material';
import { motion } from 'framer-motion';

const planes = [
  {
    nombre: 'Inicial',
    precio: '$21.150',
    detalles: [
      'Hasta 250 comprobantes de venta por mes',
      'Hasta 1 tienda online integrada',
      'Sin acceso a API para desarrolladores',
      'Un usuario administrador incluido',
    ],
    destacado: false,
  },
  {
    nombre: 'Estándar',
    precio: '$44.450',
    detalles: [
      'Hasta 1.500 comprobantes de venta por mes',
      'Hasta 3 tiendas online integradas',
      'Sin acceso a API para desarrolladores',
      'Un usuario administrador incluido',
    ],
    destacado: true,
  },
  {
    nombre: 'Pro',
    precio: '$65.700',
    detalles: [
      'Hasta 5.000 comprobantes de venta por mes',
      'Hasta 4 tiendas online integradas',
      'Con acceso a API para desarrolladores',
      'Un usuario administrador incluido',
    ],
    destacado: false,
  },
  {
    nombre: 'Full',
    precio: '$88.900',
    detalles: [
      'Cantidad ilimitada de comprobantes de venta por mes',
      'Hasta 5 tiendas online integradas',
      'Con acceso a API para desarrolladores',
      'Un usuario administrador incluido',
    ],
    destacado: false,
  },
];

function Planes() {
  const theme = useTheme();
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, background: theme.palette.background.paper }}>
      <Container maxWidth="lg">
        <Typography variant="h2" fontWeight={700} align="center" gutterBottom color={theme.palette.primary.main}>
          Planes y precios
        </Typography>
        <Grid container spacing={4} justifyContent="center" alignItems="stretch" sx={{ mt: 2 }}>
          {planes.map((plan, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Paper
                component={motion.div}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                elevation={plan.destacado ? 8 : 3}
                sx={{
                  p: 3,
                  height: '100%',
                  borderRadius: theme.shape.borderRadius,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  background: plan.destacado ? theme.palette.gradients.primary : 'white',
                  color: plan.destacado ? theme.palette.primary.contrastText : theme.palette.text.primary,
                  boxShadow: plan.destacado ? '0 8px 32px 0 rgba(0,0,0,0.10)' : undefined,
                  border: plan.destacado ? `2px solid ${theme.palette.primary.main}` : undefined,
                }}
              >
                <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                  {plan.nombre}
                </Typography>
                <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
                  {plan.precio}
                </Typography>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mb: 2 }}>
                  {plan.detalles.map((d, idx) => (
                    <Typography component="li" key={idx} sx={{ mb: 1, fontSize: '1rem' }}>
                      {d}
                    </Typography>
                  ))}
                </Box>
                <Button
                  variant={plan.destacado ? 'contained' : 'outlined'}
                  color={plan.destacado ? 'secondary' : 'primary'}
                  size="large"
                  sx={{ fontWeight: 700, mt: 'auto', px: 4, py: 1.5, borderRadius: 3 }}
                  href="#contacto"
                >
                  Comenzar ahora
                </Button>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Planes;
