import { Button, Container, Typography, Box } from '@mui/material'

function App() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          ¡Librería UBP + Material UI listo! 🚀
        </Typography>
        <Button variant="contained" color="primary">
          Probar Botón de MUI
        </Button>
      </Box>
    </Container>
  )
}

export default App