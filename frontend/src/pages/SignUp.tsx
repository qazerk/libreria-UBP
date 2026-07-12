import React, { useState } from 'react'
import { Container, Box, Typography, TextField, Button, Paper, Link, Alert } from '@mui/material'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined'
import { useAuth } from '../context/AuthContext'

export default function SignUp() {
    const [nombreCompleto, setNombreCompleto] = useState('')
    const [nombreCompletoError, setNombreCompletoError] = useState('')
    const [email, setEmail] = useState('')
    const [emailError, setEmailError] = useState('')
    const [password, setPassword] = useState('')
    const [passwordError, setPasswordError] = useState('')

    const navigate = useNavigate()
    const [apiError, setApiError] = useState('')
    const { registerUser } = useAuth()

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()

        setNombreCompletoError('')
        setEmailError('')
        passwordError && setPasswordError('')
        setApiError('')

        let validado = true

        if (!nombreCompleto.trim()){
            setNombreCompletoError('Nombre de usuario obligatorio!')
            validado = false
        } else if (nombreCompleto.length < 3 || nombreCompleto.length > 50) {
            setNombreCompletoError('Nombre debe tener entre 3 y 50 caracteres')
            validado = false
        }


        if (!email.trim()){
            setEmailError('Correo elecrónico obligatorio!')
            validado = false
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            setEmailError('Ingresá un correo electrónico válido')
            validado = false
        }

        if (!password){
            setPasswordError('Contraseña obligatoria!')
            validado = false
        } else if (password.length < 8 || password.length > 16) {
            setPasswordError('La contraseña debe tener entre 8 y 16 caracteres')
            validado = false
        }

        if (!validado) return

        try {
            await registerUser({ 
                nombre_completo: nombreCompleto, 
                email, 
                password 
            })
            navigate('/login', { state: { registered: true } })
        } catch (error: any) {
            console.error("Error devuelto por la API:", error.response?.data);

            if (error.response && error.response.data) {
            const detail = error.response.data.detail;
            if (typeof detail === 'string') {
                setApiError(detail);
            } else if (Array.isArray(detail)) {
                const errorMessages = detail.map((err: any) => `${err.loc[1]}: ${err.msg}`).join(', ');
                setApiError(`Error de validación: ${errorMessages}`);
            } else {
                setApiError('Datos de formulario inválidos para el backend.');
            }
            } else {
                setApiError('Hubo un error al intentar registrar el usuario. Intentá de nuevo.');
            }
        }
    }

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2, bgcolor: 'background.paper' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                        <Box sx={{ m: 1, bgcolor: 'primary.main', color: 'background.paper', p: 1, borderRadius: '50%', display: 'flex' }}>
                            <PersonAddOutlinedIcon />
                        </Box>
                        <Typography component="h1" variant="h5">
                            Registrarse
                        </Typography>
                    </Box>

                    {apiError && (
                        <Alert severity='error' sx={{ mb: 2, width: '100%' }}>
                            {apiError}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit} noValidate>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="username"
                            label="Nombre de Usuario"
                            name="username"
                            autoComplete="username"
                            autoFocus
                            value={nombreCompleto}
                            onChange={(e) => setNombreCompleto(e.target.value)}
                            error={Boolean(nombreCompletoError)}
                            helperText={nombreCompletoError}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="email"
                            label="Correo Electrónico"
                            name="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            error={Boolean(emailError)}
                            helperText={emailError}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Contraseña"
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            error={Boolean(passwordError)}
                            helperText={passwordError}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2, py: 1.2 }}
                        >
                            Registrarse
                        </Button>

                        <Box sx={{ textAlign: 'center', mt: 1 }}>
                            <Link component={RouterLink} to="/login" variant="body2" color="primary">
                                {"¿Ya tenés cuenta? Iniciá sesión"}
                            </Link>
                        </Box>
                    </Box>
                </Paper>
            </Box>
        </Container>
    )
}