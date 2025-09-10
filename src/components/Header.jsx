
import { Box, Typography, useTheme } from '@mui/material';

function Header() {
  const theme = useTheme();
  return (
    <Box component="header" sx={{ py: 4, textAlign: 'center', backgroundColor: theme.palette.background.default }}>
      <Typography variant="h2" fontWeight={700} gutterBottom>
        Elementor POS
      </Typography>
      <Typography variant="subtitle1">
        El punto de venta profesional para tu negocio
      </Typography>
    </Box>
  );
}

export default Header;
