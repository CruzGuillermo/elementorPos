import { Box, Typography, Container, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import InventoryIcon from '@mui/icons-material/Inventory';
import StoreIcon from '@mui/icons-material/Store';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PriceCheckIcon from '@mui/icons-material/PriceCheck';
import PaidIcon from '@mui/icons-material/Paid';

const herramientas = [
  {
    tag: 'Portal de Clientes de Dux Software',
    title: 'Portal de Clientes',
    desc: 'Tus clientes podrán gestionar sus facturas, recibos y notas de crédito, y realizar pagos que se registrarán en tu cuenta de Dux Software.',
    icon: <PeopleAltIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
  {
    tag: 'Catálogo de Dux Software',
    title: 'Catálogo',
    desc: 'Tus clientes podrán explorar todos tus productos, verificar precios, ver stock y realizar pedidos desde el catálogo.',
    icon: <LocalOfferIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
  {
    tag: 'Tesorería en Dux Software',
    title: 'Gestión de Tesorería',
    desc: 'Visualizá todos los comprobantes de cobros, revisá tus facturas pendientes y generá nuevas cuando sea necesario.',
    icon: <PaidIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
  {
    tag: 'Verificador de Precios de Dux Software',
    title: 'Verificador de Precios',
    desc: 'Tus clientes podrán ver los precios de cada producto mediante el escaneo de códigos de barras, de forma autónoma.',
    icon: <PriceCheckIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
  {
    tag: 'Ventas con Dux Software',
    title: 'Gestión de Ventas',
    desc: 'Registrá ventas y emití facturas electrónicas en segundos. Compartí comprobantes por Email o Whatsapp.',
    icon: <ReceiptLongIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
  {
    tag: 'Compras con Dux Software',
    title: 'Gestión de Compras',
    desc: 'Controlá fácilmente los gastos, categorizalos por proveedor, fecha, monto, saldo y estado. Simplificá tu administración y visualizá tus finanzas.',
    icon: <ShoppingCartIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
  {
    tag: 'Stock con Dux Software',
    title: 'Control de Stock',
    desc: 'Controlá tu inventario en tiempo real en múltiples sucursales y depósitos. Stock siempre sincronizado en todas tus tiendas.',
    icon: <InventoryIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
  {
    tag: 'Punto de Venta de Dux Software',
    title: 'Punto de Venta',
    desc: 'Registrá ventas de manera mas rápida y fácil. Ideal para negocios que tienen que realizar muchas ventas de forma ágil.',
    icon: <StoreIcon sx={{ fontSize: 38, color: '#fff' }} />,
  },
];

function Herramientas() {
  const theme = useTheme();
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, background: '#fff', position: 'relative', zIndex: 1 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          fontWeight={800}
          align="center"
          gutterBottom
          sx={{ color: theme.palette.primary.main, letterSpacing: 0.5 }}
        >
          Todo tu negocio en una sola plataforma
        </Typography>
        <Typography
          align="center"
          color={theme.palette.text.secondary}
          sx={{ mb: 7, fontSize: { xs: 18, md: 20 }, maxWidth: 600, mx: 'auto' }}
        >
          Herramientas que impulsan tus ventas
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' },
            gap: { xs: 3, md: 4 },
            mt: 4,
          }}
        >
          {herramientas.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.10 }}
              style={{ width: '100%' }}
            >
              <Box
                sx={{
                  p: 3,
                  background: 'rgba(255,255,255,0.92)',
                  borderRadius: theme.shape.borderRadius * 2,
                  boxShadow: '0 4px 24px 0 rgba(26,35,126,0.10)',
                  border: `1.5px solid ${theme.palette.primary.light}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minHeight: 260,
                  backdropFilter: 'blur(6px)',
                  transition: 'box-shadow 0.3s, transform 0.3s',
                  cursor: 'pointer',
                  '&:hover': {
                    boxShadow: '0 8px 36px 0 rgba(26,35,126,0.18)',
                    transform: 'translateY(-6px) scale(1.03)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                    boxShadow: '0 2px 12px 0 rgba(0,198,255,0.13)',
                  }}
                >
                  {h.icon}
                </Box>
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary, mb: 0.5, fontWeight: 600, fontSize: 13, textAlign: 'center' }}>
                  {h.tag}
                </Typography>
                <Typography variant="h6" fontWeight={700} align="center" sx={{ color: theme.palette.primary.main, fontSize: 19, mb: 1 }}>
                  {h.title}
                </Typography>
                <Typography align="center" color={theme.palette.text.secondary} sx={{ fontSize: 15, fontWeight: 500, lineHeight: 1.5 }}>
                  {h.desc}
                </Typography>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default Herramientas;
