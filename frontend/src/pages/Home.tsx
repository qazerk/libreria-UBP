import { Container, Typography, Box } from '@mui/material'

export default function Home() {
    return (
        <Container maxWidth="md">
            <Box sx={{ mt: 8, textAlign: 'center' }}>
                <Typography variant="h3" component="h1" gutterBottom>
                    Bienvenidos a la Librería UBP
                </Typography>
                <Typography variant="h6" color="text.secondary">
                    Gestioná tu biblioteca personal.
                </Typography>
            </Box>
        </Container>
    )
}