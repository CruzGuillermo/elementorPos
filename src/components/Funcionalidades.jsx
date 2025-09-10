import React from 'react';
import { motion } from 'framer-motion';
import { Box, Typography, useTheme, IconButton, useMediaQuery } from '@mui/material';
import { useRef, useEffect } from 'react';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import BarChartIcon from '@mui/icons-material/BarChart';
import StoreIcon from '@mui/icons-material/Store';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import PaymentIcon from '@mui/icons-material/Payment';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import SecurityIcon from '@mui/icons-material/Security';

const features = [
  {
    icon: <ReceiptLongIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Facturación', desc: 'Emití tickets, facturas y notas de crédito electrónicas en segundos.'
  },
  {
    icon: <InventoryIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Stock', desc: 'Controlá tu inventario en tiempo real y recibí alertas automáticas.'
  },
  {
    icon: <PeopleAltIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Clientes', desc: 'Gestioná tu base de clientes y sus cuentas corrientes.'
  },
  {
    icon: <BarChartIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Reportes', desc: 'Visualizá ventas, productos más vendidos y estadísticas clave.'
  },
  {
    icon: <StoreIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Sucursales', desc: 'Manejá múltiples sucursales y usuarios con diferentes permisos.'
  },
  {
    icon: <LocalOfferIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Listas de precios', desc: 'Creá y gestioná múltiples listas de precios, promociones y descuentos personalizados.'
  },
  {
    icon: <PaymentIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Pagos electrónicos', desc: 'Aceptá pagos con tarjetas, QR y billeteras digitales de forma segura y rápida.'
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Soporte 24/7', desc: 'Accedé a asistencia técnica personalizada en cualquier momento.'
  },
  {
    icon: <CloudSyncIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Respaldo en la nube', desc: 'Tus datos siempre seguros y accesibles desde cualquier dispositivo.'
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 38, color: '#fff' }} />, label: 'Seguridad avanzada', desc: 'Protección de la información con cifrado y controles de acceso.'
  },
];

          function Funcionalidades() {
            const theme = useTheme();
            const isMd = useMediaQuery(theme.breakpoints.up('md'));
            const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const visibleCount = isMd ? 4 : isSm ? 2 : 1;
  const listRef = useRef();

  // Duplicamos el array para efecto infinito
  const extended = [...features, ...features];

  // Animación CSS
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let animationId;
    let start;
    let lastTimestamp = 0;
  const speed = 0.18; // px/ms, más lento para mejor lectura

    function step(timestamp) {
      if (!start) start = timestamp;
      const elapsed = timestamp - lastTimestamp;
      lastTimestamp = timestamp;
      list.scrollLeft += speed * elapsed;
      // Reinicia cuando llega al final de la primera mitad
      if (list.scrollLeft >= list.scrollWidth / 2) {
        list.scrollLeft = 0;
      }
      animationId = requestAnimationFrame(step);
    }
    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [isMd, isSm]);

            return (
              <Box id="funcionalidades" sx={{ py: { xs: 8, md: 12 }, background: '#fff !important', position: 'relative', zIndex: 1 }}>
                <motion.div
                  initial={{ opacity: 0, y: -40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
                >
                  <Typography
                    align="center"
                    gutterBottom
                    sx={{
                      fontWeight: 900,
                      fontSize: { xs: 32, md: 44 },
                      letterSpacing: 1.5,
                      background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      textShadow: '0 4px 24px rgba(76,177,246,0.18)',
                      mb: 2,
                    }}
                  >
                    ¡Descubrí todo lo que podés hacer!
                  </Typography>
                </motion.div>
                <Typography align="center" color={theme.palette.text.secondary} sx={{ mb: 7, fontSize: { xs: 18, md: 20 }, maxWidth: 600, mx: 'auto' }}>
                  Todo lo que tu negocio necesita para crecer y simplificar la gestión, en una sola plataforma.
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
                  <Box
                    ref={listRef}
                    sx={{
                      width: '100%',
                      overflow: 'hidden',
                      maxWidth: '100%',
                      position: 'relative',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
              gap: isMd ? 4 : 2,
                        width: 'max-content',
                      }}
                    >
                      {extended.map((f, i) => (
                        <Box
                          key={f.label + '-' + i}
                          sx={{
                            flex: '0 0 auto',
                            minWidth: 220,
                            maxWidth: 340,
                            p: { xs: 2.5, md: 3.5 },
                              background: '#fff',
                            borderRadius: 3,
                            boxShadow: '0 6px 32px 0 rgba(26,35,126,0.13)',
                            border: 'none',
                            borderBottom: `6px solid`,
                            borderImage: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}) 1`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                minHeight: 280,
                            m: { xs: 0.1, md: 0.3 },
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'box-shadow 0.3s, transform 0.3s, border 0.3s',
                            cursor: 'pointer',
                            backdropFilter: 'blur(3px)',
                            '&:hover': {
                              boxShadow: '0 16px 48px 0 rgba(0,198,255,0.18)',
                              transform: 'translateY(-6px) scale(1.04)',
                              background: 'rgba(255,255,255,1)',
                            },
                          }}
                        >
                          <Box
                            sx={{
                              width: 64,
                              height: 64,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              mb: 1.5,
                              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                              borderRadius: 2,
                              boxShadow: '0 2px 8px 0 rgba(0,198,255,0.10)',
                            }}
                          >
                            {f.icon}
                          </Box>
                          <Typography variant="h6" fontWeight={700} align="center" sx={{ mt: 1, color: theme.palette.primary.main, fontSize: 20, letterSpacing: 0.2 }}>
                            {f.label}
                          </Typography>
                          <Typography align="center" color={theme.palette.text.secondary} sx={{ mt: 1.5, fontSize: 16, fontWeight: 500, lineHeight: 1.5 }}>
                            {f.desc}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Box>
            );
          }

export default Funcionalidades;
