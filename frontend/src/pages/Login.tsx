import React, { useState } from 'react'
import { Container, Box, Typography, TextField, Button, Paper, Link, Alert } from '@mui/material'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { authService } from '../services/authService'

export default function Login() {
    const [email, setEmail] = useState('')
    const [emailError, setEmailError] = useState('')
    const [password, setPassword] = useState('')
    const [passwordError, setPasswordError] = useState('')

    const [apiError, setApiError] = useState('')

    const navigate = useNavigate()
    const location = useLocation()
    const registrado = location.state?.registered

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()

        setEmailError('')
        passwordError && setPasswordError('')
        setApiError('')

        let validado = true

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
            const data = await authService.login({ email, password })
            localStorage.setItem('token', data.access_token)

            console.log('login exitoso, token:', data.access_token)
        } catch (error: any) {
            console.error('Error en el login:', error.response?.data)

            if (error.response && error.response.status === 401) {
                setApiError('Correo electrónico o contraseña incorrectos.')
            } else if (error.response && error.response.data && error.response.data.detail) {
                setApiError(error.response.data.detail)
            } else {
                setApiError('No se pudo conectar con el servidor. Intentá más tarde.')
            }
        }
    }
    
    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2, bgcolor: 'background.paper' }}>

                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                        <Box sx={{ m: 1, bgcolor: 'primary.main', color: 'background.paper', p: 1, borderRadius: '50%', display: 'flex' }}>
                            <LockOutlinedIcon />
                        </Box>
                        <Typography component="h1" variant="h5">
                            Iniciar Sesión
                        </Typography>
                    </Box>

                    {registrado && (
                        <Alert severity="success" sx={{ mb: 2, width: '100%' }}>
                            ¡Cuenta creada con éxito! Ya podés iniciar sesión.
                        </Alert>
                    )}

                    {apiError && (
                        <Alert severity="error" sx={{ mb: 2, width: '100%' }}>
                            {apiError}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit} noValidate>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="email"
                            label="Correo Electrónico"
                            name="email"
                            autoComplete="email"
                            autoFocus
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
                            autoComplete="current-password"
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
                        Ingresar
                        </Button>
                        
                        <Box sx={{ textAlign: 'center', mt: 1 }}>
                            <Link component={RouterLink} to="/signup" variant="body2" color="primary">
                                {"¿No tenés una cuenta? Registrate aquí"}
                            </Link>
                        </Box>
                    </Box>

                </Paper>
            </Box>
        </Container>
    )
}