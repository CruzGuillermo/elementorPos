import React from 'react';
import { Box, Typography, useTheme, Container, Link, Stack, Modal, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

function Footer() {
  const theme = useTheme();
  const [openModal, setOpenModal] = React.useState(null);
  const modalContent = {
    terminos: {
      title: 'Términos y condiciones',
      text: `Estos son los términos y condiciones de uso de Elementor POS. El usuario acepta que...\n\n1. Uso del servicio: El usuario se compromete a utilizar la plataforma de acuerdo a la ley y buenas costumbres.\n2. Responsabilidad: Elementor POS no se responsabiliza por...\n3. Modificaciones: Nos reservamos el derecho de modificar estos términos en cualquier momento.\n\n(Contenido de ejemplo, reemplazar por texto legal real)`
    },
    privacidad: {
      title: 'Política de privacidad',
      text: `La privacidad de nuestros usuarios es fundamental.\n\n1. Recopilación de datos: Recopilamos información personal solo para mejorar el servicio.\n2. Uso de datos: Los datos no serán compartidos con terceros sin consentimiento.\n3. Seguridad: Implementamos medidas de seguridad para proteger la información.\n\n(Contenido de ejemplo, reemplazar por texto legal real)`
    },
    soporte: {
      title: 'Soporte',
      text: `Nuestro equipo de soporte está disponible para ayudarte.\n\n1. Horarios: Lunes a viernes de 9 a 18hs.\n2. Canales: Email, WhatsApp y chat en la plataforma.\n3. Tiempo de respuesta: Nos esforzamos por responder en menos de 24hs.\n\n(Contenido de ejemplo, reemplazar por texto real de soporte)`
    }
  };
  const handleOpen = (key) => setOpenModal(key);
  const handleClose = () => setOpenModal(null);
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        mt: 8,
        borderTop: `1.5px solid ${theme.palette.divider}`,
        color: theme.palette.getContrastText(theme.palette.primary.main),
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 3,
        }}
      >
        {/* Logo y nombre */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            mb: { xs: 2, md: 0 },
            width: { xs: '100%', md: 'auto' },
            justifyContent: { xs: 'center', md: 'flex-start' },
          }}
        >
          <Box
            component="img"
            src="/logopos.png"
            alt="Logo Elementor POS"
            sx={{
              height: 38,
              mr: 1,
              borderRadius: 2,
              boxShadow: '0 2px 12px 0 rgba(0,0,0,0.10)',
              background: '#fff',
              p: 0.5,
            }}
          />
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              letterSpacing: 1,
              color: theme.palette.getContrastText(theme.palette.primary.main),
              textShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
          >
            Elementor POS
          </Typography>
        </Box>
        {/* Enlaces útiles */}
        <Stack
          direction="row"
          spacing={2}
          sx={{
            mb: { xs: 2, md: 0 },
            flexWrap: 'wrap',
            justifyContent: { xs: 'center', md: 'flex-start' },
            width: { xs: '100%', md: 'auto' },
          }}
        >
          {/*
          <Link
            component="button"
            underline="hover"
            color="inherit"
            variant="body2"
            sx={{
              fontWeight: 500,
              opacity: 0.9,
              '&:hover': { opacity: 1, textDecoration: 'underline' },
              transition: 'opacity 0.18s',
            }}
            onClick={() => handleOpen('terminos')}
          >
            Términos y condiciones
          </Link>
          <Link
            component="button"
            underline="hover"
            color="inherit"
            variant="body2"
            sx={{
              fontWeight: 500,
              opacity: 0.9,
              '&:hover': { opacity: 1, textDecoration: 'underline' },
              transition: 'opacity 0.18s',
            }}
            onClick={() => handleOpen('privacidad')}
          >
            Privacidad
          </Link>
          <Link
            component="button"
            underline="hover"
            color="inherit"
            variant="body2"
            sx={{
              fontWeight: 500,
              opacity: 0.9,
              '&:hover': { opacity: 1, textDecoration: 'underline' },
              transition: 'opacity 0.18s',
            }}
            onClick={() => handleOpen('soporte')}
          >
            Soporte
          </Link>
          */}
        </Stack>
      </Container>
      <Typography
        variant="body2"
        sx={{
          mt: 4,
          textAlign: 'center',
          color: theme.palette.getContrastText(theme.palette.primary.main),
          opacity: 0.8,
          fontSize: { xs: '0.95rem', md: '1rem' },
        }}
      >
        © {new Date().getFullYear()} Elementor POS. Todos los derechos reservados.
      </Typography>
      <Typography
        variant="body2"
        sx={{
          textAlign: 'center',
          color: theme.palette.getContrastText(theme.palette.primary.main),
          opacity: 0.7,
          fontSize: { xs: '0.92rem', md: '1rem' },
          mt: 1,
        }}
      >
        Desarrollado por{' '}
        <Link
          href="https://portafolio-eta-eight.vercel.app/"
          target="_blank"
          rel="noopener"
          color="inherit"
          underline="hover"
          sx={{ fontWeight: 600 }}
        >
          Guillermo Cruz
        </Link>
      </Typography>
    {/*
    <Modal open={!!openModal} onClose={handleClose}>
      <Box sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        bgcolor: '#fff',
        color: '#222',
        boxShadow: 24,
        borderRadius: 3,
        p: { xs: 3, md: 5 },
        maxWidth: 520,
        width: '90vw',
        maxHeight: '80vh',
        overflowY: 'auto',
      }}>
        <IconButton onClick={handleClose} sx={{ position: 'absolute', top: 12, right: 12 }}>
          <CloseIcon />
        </IconButton>
        <Typography variant="h5" fontWeight={800} sx={{ mb: 2, color: theme.palette.primary.main }}>
          {openModal ? modalContent[openModal].title : ''}
        </Typography>
        <Typography variant="body1" sx={{ whiteSpace: 'pre-line', fontSize: 17, color: '#222', opacity: 0.95 }}>
          {openModal ? modalContent[openModal].text : ''}
        </Typography>
      </Box>
    </Modal>
    */}
    </Box>
  );
}

export default Footer;
