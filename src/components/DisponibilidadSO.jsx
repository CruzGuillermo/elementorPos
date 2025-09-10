import { Box, Typography, Stack, Paper, Collapse } from '@mui/material';
import React from 'react';
import { Monitor, Apple, Terminal } from 'lucide-react';

function DisponibilidadSO() {
  const [open, setOpen] = React.useState(null);
  const sistemas = [
    {
      key: 'windows',
      icon: <Monitor size={38} color="#0078D6" />,
      label: 'Windows',
      desc: 'Compatible con Windows 10/11 64 bit. Instalador rápido y seguro.'
    },
    {
      key: 'mac',
      icon: <Apple size={38} color="#222" />,
      label: 'Mac OS',
      desc: 'Versión universal para Mac OS (Intel y Apple Silicon).'
    },
    {
      key: 'linux',
      icon: <Terminal size={38} color="#333" />,
      label: 'Linux',
      desc: 'Compatible con Ubuntu, Debian, Fedora y RedHat.'
    }
  ];
  return (
    <Box component="section" id="disponibilidad" sx={{
      py: { xs: 4, md: 7 },
      background: 'linear-gradient(120deg, #f8fafc 60%, #e9f1fb 100%)',
      textAlign: 'center',
      borderRadius: { xs: 0, md: 8 },
      my: { xs: 2, md: 4 },
    }}>
      <Typography variant="h4" fontWeight={800} gutterBottom sx={{ letterSpacing: 0.2, color: '#1a237e', fontSize: { xs: 22, sm: 28, md: 32 } }}>
        Disponible en todos los sistemas operativos
      </Typography>
      <Typography variant="body1" sx={{ maxWidth: 540, mx: 'auto', color: '#374151', mb: 3, fontSize: { xs: 15, sm: 17, md: 18 } }}>
        Nuestro software está disponible para descarga inmediata y es totalmente compatible con Windows, Mac OS y Linux. Instala y gestiona tu negocio sin límites, en cualquier dispositivo de escritorio. Disfruta de actualizaciones automáticas, soporte multiplataforma y la mejor experiencia profesional, sin importar el sistema operativo que utilices.
      </Typography>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 2.5, sm: 4 }}
        justifyContent="center"
        alignItems="center"
        sx={{ mt: 4, width: '100%' }}
      >
        {sistemas.map((s, i) => (
          <Paper
            key={s.key}
            elevation={3}
            onClick={() => setOpen(open === s.key ? null : s.key)}
            sx={{
              p: { xs: 2.2, sm: 3.5 },
              minWidth: { xs: 0, sm: 140 },
              width: { xs: '90vw', sm: 180, md: 220 },
              maxWidth: { xs: 340, sm: 220 },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              borderRadius: 4,
              boxShadow: `0 4px 24px 0 ${s.key === 'windows' ? '#0078D622' : s.key === 'mac' ? '#22222222' : '#33333322'}`,
              transition: 'transform 0.18s, box-shadow 0.18s',
              cursor: 'pointer',
              '&:hover': {
                transform: 'translateY(-6px) scale(1.04)',
                boxShadow: `0 8px 32px 0 ${s.key === 'windows' ? '#0078D644' : s.key === 'mac' ? '#22222244' : '#33333344'}`,
              },
              background: '#fff',
              position: 'relative',
            }}
          >
            {open !== s.key && (
              <>
                <Box sx={{
                  width: { xs: 48, sm: 64 },
                  height: { xs: 48, sm: 64 },
                  borderRadius: '50%',
                  background: s.key === 'windows'
                    ? 'linear-gradient(135deg, #e3f0ff 60%, #b3d6fc 100%)'
                    : s.key === 'mac'
                    ? 'linear-gradient(135deg, #f3f3f3 60%, #e0e0e0 100%)'
                    : 'linear-gradient(135deg, #f7f7f7 60%, #eaeaea 100%)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.5,
                }}>
                  {s.icon}
                </Box>
                <Typography fontWeight={700} sx={{ fontSize: { xs: 16, sm: 18 }, color: s.key === 'windows' ? '#1a237e' : s.key === 'mac' ? '#222' : '#333' }}>{s.label}</Typography>
              </>
            )}
            {open === s.key && (
              <Box sx={{
                px: 1.5,
                py: 1,
                borderRadius: 2,
                background: '#f5f7fa',
                color: '#222',
                fontSize: 15,
                boxShadow: '0 2px 8px #0001',
                minWidth: 120,
                maxWidth: { xs: 220, sm: 240 },
                mx: 'auto',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
              }}>
                {s.desc}
              </Box>
            )}
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}

export default DisponibilidadSO;
