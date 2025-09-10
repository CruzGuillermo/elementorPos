import React, { useState, useRef } from "react";
import emailjs from 'emailjs-com';
import { motion } from 'framer-motion';
import { Box, Typography, Button, Container, TextField, Stack } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
// import Lottie from 'lottie-react';
// import writingAnimation from '../assets/lf20_2ks3pjua.json'; // Animación de escribir
import { FaPen } from "react-icons/fa";
import "./Contact.css"; // Asegúrate de crear este archivo para los estilos

function Contact() {
  const theme = useTheme();
  const [isTyping, setIsTyping] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(null);
  const formRef = useRef();

  const handleInputChange = () => {
    setIsTyping(true);
    clearTimeout(window.typingTimeout);
    window.typingTimeout = setTimeout(() => setIsTyping(false), 1500);
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setSuccess(null);
    emailjs.sendForm(
      'service_owxjuxb', // Service ID
      'template_7yixv4g', // Template ID
      formRef.current,
      'zwSqoDsfu8ivSSh5o' // Public Key
    )
      .then(() => {
        setSuccess(true);
        setSending(false);
        formRef.current.reset();
      })
      .catch(() => {
        setSuccess(false);
        setSending(false);
      });
  };

  return (
    <Box component="section" id="contacto" sx={{ py: 6, backgroundColor: theme.palette.background.default, textAlign: 'center' }}>
      <Container maxWidth="sm">
        <Box sx={{ width: 180, mx: 'auto', mb: 2 }}>
          {/* Aquí estaba Lottie, ahora vacío */}
        </Box>
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        >
          <Typography
            variant="h2"
            fontWeight={900}
            gutterBottom
            sx={{
              fontSize: { xs: 30, md: 40 },
              letterSpacing: 1.5,
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 4px 24px rgba(76,177,246,0.18)',
              mb: 2,
            }}
          >
            ¡Contactanos y transformá tu negocio!
          </Typography>
        </motion.div>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Contáctanos para una demo personalizada o más información.
        </Typography>
        <Box
          component="form"
          ref={formRef}
          sx={{ mb: 3, mt: 2 }}
          autoComplete="off"
          onSubmit={handleSendEmail}
        >
          <Stack spacing={2}>
            <TextField
              label="Nombre"
              name="nombre"
              variant="outlined"
              fullWidth
              required
              onFocus={() => setIsTyping(true)}
              onBlur={() => setIsTyping(false)}
              onChange={handleInputChange}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              variant="outlined"
              fullWidth
              required
              onFocus={() => setIsTyping(true)}
              onBlur={() => setIsTyping(false)}
              onChange={handleInputChange}
            />
            <TextField
              label="Mensaje"
              name="mensaje"
              variant="outlined"
              fullWidth
              required
              multiline
              minRows={3}
              onFocus={() => setIsTyping(true)}
              onBlur={() => setIsTyping(false)}
              onChange={handleInputChange}
            />
            <Button type="submit" variant="contained" color="primary" size="large" sx={{ fontWeight: 600 }} disabled={sending}>
              {sending ? 'Enviando...' : 'Enviar mensaje'}
            </Button>
            {success === true && (
              <Typography color="success.main" fontWeight={600} sx={{ mt: 1 }}>
                ¡Mensaje enviado correctamente!
              </Typography>
            )}
            {success === false && (
              <Typography color="error.main" fontWeight={600} sx={{ mt: 1 }}>
                Ocurrió un error al enviar. Intenta nuevamente.
              </Typography>
            )}
          </Stack>
        </Box>
        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
          <Button
            href="mailto:guillermobelizcruz98@gmail.com"
            startIcon={<EmailIcon />}
            variant="outlined"
            color="primary"
            sx={{ fontWeight: 600 }}
          >
            Gmail
          </Button>
          <Button
            href="https://wa.me/5493855152148"
            target="_blank"
            rel="noopener"
            startIcon={<WhatsAppIcon />}
            variant="outlined"
            color="success"
            sx={{ fontWeight: 600 }}
          >
            WhatsApp
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}

export default Contact;
