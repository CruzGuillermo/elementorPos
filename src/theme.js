
import { createTheme } from "@mui/material/styles";

// Paleta inspirada en Dux Software
const primaryMain = "#1A237E"; // Azul oscuro
const primaryLight = "#3949AB"; // Azul medio
const primaryDark = "#121858"; // Azul más oscuro
const secondaryMain = "#00C6FF"; // Celeste
const backgroundDefault = "#F5F7FA"; // Gris claro
const backgroundPaper = "#FFFFFF";
const textPrimary = "#222B45"; // Casi negro
const textSecondary = "#6B778C"; // Gris azulado

const theme = createTheme({
  palette: {
    primary: {
      main: primaryMain,
      light: primaryLight,
      dark: primaryDark,
      contrastText: "#fff",
    },
    secondary: {
      main: secondaryMain,
      contrastText: "#fff",
    },
    background: {
      default: backgroundDefault,
      paper: backgroundPaper,
    },
    text: {
      primary: textPrimary,
      secondary: textSecondary,
    },
    gradients: {
      primary: `linear-gradient(135deg, ${primaryMain} 0%, ${secondaryMain} 100%)`,
      secondary: `linear-gradient(135deg, ${primaryLight} 0%, ${primaryDark} 100%)`,
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "2.5rem",
      color: textPrimary,
    },
    h2: {
      fontWeight: 600,
      fontSize: "2rem",
      color: textPrimary,
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.75rem",
      color: textPrimary,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
      color: textSecondary,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: Array(25).fill("none"),
});

export default theme;
