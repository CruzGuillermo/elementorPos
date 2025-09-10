const navLinks = [
  { label: 'Inicio', href: '#hero', id: 'hero' },
  { label: 'Soluciones', href: '#funcionalidades', id: 'funcionalidades' },
  { label: 'Rubros', href: '#rubros', id: 'rubros' },
  { label: 'Características', href: '#features', id: 'features' },
  { label: 'Beneficios', href: '#benefits', id: 'benefits' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
];
import React, { useState, useEffect } from 'react';
function getCurrentSection(navLinks) {
  const scrollY = window.scrollY;
  let current = navLinks[0].id;
  for (const link of navLinks) {
    const el = document.getElementById(link.id);
    if (el) {
      const offset = el.offsetTop - 80; // Ajuste para navbar sticky
      if (scrollY >= offset) {
        current = link.id;
      }
    }
  }
  return current;
}
import { AppBar, Box, Toolbar, Typography, Button, IconButton, Menu, MenuItem, Container, useTheme, Link } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';



function Navbar() {
  const [activeSection, setActiveSection] = useState(navLinks[0].id);

  useEffect(() => {
    const onScroll = () => {
      setActiveSection(getCurrentSection(navLinks));
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const theme = useTheme();
  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: '#fff',
        color: '#222',
        boxShadow: '0 2px 12px 0 rgba(0,0,0,0.10)',
        px: { xs: 0, md: 2 },
      }}
    >
      <Container maxWidth="xl" disableGutters>
        <Toolbar disableGutters sx={{ minHeight: { xs: 56, md: 64 }, px: { xs: 1, md: 0 } }}>
          {/* Logo a la izquierda */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              mr: { xs: 0, md: 2 },
              flex: 'none',
              justifyContent: 'flex-start',
              width: 'auto',
              minWidth: 0,
            }}
          >
            <Link href="#hero" underline="none" sx={{ display: 'flex', alignItems: 'center' }}>
              <img
                src="/elementor.png"
                alt="Logotipo Elementor POS"
                style={{
                  width: 80,
                  height: 32,
                  marginRight: 8,
                  objectFit: 'contain',
                  display: 'block',
                  maxWidth: '100%',
                }}
              />
            </Link>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: { md: 0.5 },
              minWidth: 0,
            }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                sx={{
                  color: activeSection === link.id ? theme.palette.primary.main : 'inherit',
                  fontWeight: activeSection === link.id ? 800 : 600,
                  fontSize: { xs: '0.98rem', md: '1rem' },
                  mx: { xs: 0.5, md: 1.5 },
                  letterSpacing: 0.5,
                  textTransform: 'none',
                  minWidth: 0,
                  px: { xs: 1, md: 2 },
                  borderBottom: activeSection === link.id ? `2.5px solid ${theme.palette.primary.main}` : 'none',
                  borderRadius: 0,
                  transition: 'color 0.2s, border-bottom 0.2s',
                }}
                component={Link}
              >
                {link.label}
              </Button>
            ))}
          </Box>
          {/* Acciones a la derecha */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1.5, ml: 2 }}>
            <Button
              href="#contacto"
              variant="outlined"
              color="primary"
              sx={{
                fontWeight: 600,
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                px: 2.5,
                fontSize: { xs: '0.98rem', md: '1.08rem' },
                borderRadius: 3,
                background: '#fff',
                '&:hover': {
                  background: theme.palette.primary.light,
                  color: '#fff',
                  borderColor: theme.palette.primary.main,
                },
              }}
            >
              Contacto
            </Button>
          </Box>
          {/* Botón de contacto en mobile */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-end', alignItems: 'center' }}>
            <IconButton
              size="large"
              aria-label="menú de navegación"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
              sx={{ ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              keepMounted
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' },
                '& .MuiPaper-root': {
                  width: '100vw',
                  maxWidth: '100vw',
                  left: 0,
                  borderRadius: 0,
                  p: 0,
                },
              }}
            >
              <Box sx={{ px: 0, py: 0 }}>
                {navLinks.map((link) => (
                  <MenuItem
                    key={link.label}
                    onClick={handleCloseNavMenu}
                    component="a"
                    href={link.href}
                    sx={{ py: 1.2, px: 2, fontSize: '1rem', width: '100vw', textAlign: 'center' }}
                  >
                    <Typography textAlign="center" sx={{ width: '100%' }}>
                      {link.label}
                    </Typography>
                  </MenuItem>
                ))}
                <MenuItem
                  onClick={handleCloseNavMenu}
                  component="a"
                  href="#contacto"
                  sx={{ py: 1.2, px: 2, fontWeight: 600, fontSize: '1rem', width: '100vw', textAlign: 'center' }}
                >
                  <Typography textAlign="center" sx={{ fontWeight: 600, width: '100%' }}>
                    Contacto
                  </Typography>
                </MenuItem>
              </Box>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
