import { Box, Typography, Container, useTheme } from '@mui/material';

function DemoEnVivo() {
  const theme = useTheme();
  return (
    <Box id="demo" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md" sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: 6 }}>
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Box
            component="img"
            src="https://www.duxsoftware.com.ar/wp-content/uploads/2025/07/imagenes-items-5.png"
            alt="Demostración en vivo Dux Software"
            sx={{
              width: { xs: '100%', md: 400 },
              maxWidth: '100%',
              borderRadius: 4,
              boxShadow: '0 4px 32px 0 rgba(26,35,126,0.10)',
              background: '#fff',
            }}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h3" fontWeight={800} sx={{ color: theme.palette.primary.main, mb: 2 }}>
            Demostración 
          </Typography>
          <Typography variant="h6" color={theme.palette.text.secondary} sx={{ mb: 2 }}>
            El sistema de ventas que potencia tu negocio
          </Typography>
          <Typography color={theme.palette.text.primary} sx={{ fontSize: 17, lineHeight: 1.6 }}>
            Gestioná ventas, stock y clientes en tiempo real, desde cualquier dispositivo. Automatizá tareas, emití comprobantes electrónicos y accedé a reportes clave para tomar mejores decisiones. Todo en una plataforma ágil, intuitiva y lista para crecer con vos.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default DemoEnVivo;
