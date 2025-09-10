import { Box, Typography, Container, Grid, useTheme } from '@mui/material';

const partners = [
  { src: 'https://www.duxsoftware.com.ar/wp-content/uploads/2024/08/1-2.webp', alt: 'Tienda Nube' },
  { src: 'https://www.duxsoftware.com.ar/wp-content/uploads/2024/08/3-1.webp', alt: 'ISO 9001' },
  { src: 'https://www.duxsoftware.com.ar/wp-content/uploads/2024/08/2-2.webp', alt: 'Mercado Libre Platinum' },
];

function Certificaciones() {
  const theme = useTheme();
  return (
    <Box sx={{ py: { xs: 5, md: 8 }, background: theme.palette.background.default }}>
      <Container maxWidth="md">
        <Typography variant="h2" fontWeight={700} align="center" gutterBottom color={theme.palette.primary.main}>
          Certificaciones y partners
        </Typography>
        <Grid container spacing={4} justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
          {partners.map((p, i) => (
            <Grid item xs={6} sm={4} md={3} key={i} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Box component="img" src={p.src} alt={p.alt} sx={{ maxWidth: 120, maxHeight: 80, objectFit: 'contain', filter: 'grayscale(1)', opacity: 0.9 }} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Certificaciones;
