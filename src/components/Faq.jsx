import React from 'react';
import { Box, Typography, Accordion, AccordionSummary, AccordionDetails, Container } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqs = [
  // ...existing questions...
  {
    question: '¿Qué es Elementor POS?',
    answer: 'Es un sistema de gestión y facturación en la nube para negocios de todos los rubros.'
  },
  {
    question: '¿Puedo usarlo desde mi celular o tablet?',
    answer: 'No, Elementor POS está diseñado exclusivamente para computadoras de escritorio o portátiles. No es compatible con celulares ni tablets.'
  },
  {
    question: '¿Cómo accedo a la demo?',
    answer: 'Puedes solicitar una demo personalizada desde la sección de contacto.'
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer: 'Aceptamos pagos en efectivo y transferencias bancarias.'
  },
  {
    question: '¿Puedo cancelar cuando quiera?',
    answer: 'Sí, no hay contratos de permanencia. Puedes cancelar tu suscripción en cualquier momento.'
  },
   {
    question: '¿Tienes dudas?',
    answer: '¡Contáctanos! Respondemos todas tus dudas e inquietudes sin costo.'
  },
];

function Faq() {
  return (
    <Box component="section" id="faq" sx={{ py: 8, background: '#f8fafd' }}>
      <Container maxWidth="md">
        <Typography variant="h3" fontWeight={700} align="center" gutterBottom>
          Preguntas frecuentes
        </Typography>
        {faqs.map((faq, i) => (
          <Accordion key={i} sx={{ mb: 2, borderRadius: 2, boxShadow: 1 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight={600}>{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box sx={{
                position: 'relative',
                display: 'inline-block',
                background: '#fff',
                borderRadius: '24px 24px 24px 0',
                px: 3,
                py: 2,
                boxShadow: 2,
                minWidth: 180,
                maxWidth: '100%',
                mb: 1.5,
              }}>
                <Typography color="text.secondary">{faq.answer}</Typography>
                <Box
                  sx={{
                    content: '""',
                    position: 'absolute',
                    left: 24,
                    bottom: -18,
                    width: 0,
                    height: 0,
                    borderTop: '18px solid #fff',
                    borderLeft: '18px solid transparent',
                    borderRight: '18px solid transparent',
                    filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.04))',
                  }}
                />
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}

export default Faq;
