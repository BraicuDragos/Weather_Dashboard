import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#0b5cad' },
        secondary: { main: '#b45309' },
        background: { default: '#f3f6fa', paper: '#ffffff' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#7cb8ff' },
        secondary: { main: '#fbbf24' },
        background: { default: '#0d1520', paper: '#152233' },
      },
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '2rem', fontWeight: 700 },
    h2: { fontSize: '1.375rem', fontWeight: 600 },
    h3: { fontSize: '1rem', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
})

export default theme
