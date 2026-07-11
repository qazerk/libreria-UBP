import { Container, Typography, Box } from '@mui/material'

export default function Login() {
    return (
        <Container maxWidth="sm">
            <Box sx={{ mt: 8, textAlign: 'center' }}>
                <Typography variant="h4" component="h1">
                    Iniciar Sesión
                </Typography>
                {/* Formulario de login */}
            </Box>
        </Container>
    )
}