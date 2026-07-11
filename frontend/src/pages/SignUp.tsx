import React, { useState } from 'react'
import { Container, Box, Typography, TextField, Button, Paper, Link } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined'

export default function SignUp() {
    const [username, setUsername] = useState('')
    const [usernameError, setUsernameError] = useState('')
    const [email, setEmail] = useState('')
    const [emailError, setEmailError] = useState('')
    const [password, setPassword] = useState('')
    const [passwordError, setPasswordError] = useState('')

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault()

        setUsernameError('')
        setEmailError('')
        passwordError && setPasswordError('')

        let validado = true

        if (!username.trim()){
            setUsernameError('Nombre de usuario obligatorio!')
            validado = false
        } else if (username.length < 3 || username.length > 50) {
            setUsernameError('Nombre debe tener entre 3 y 50 caracteres')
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


        // TODO: Conectar con el servicio de Axios para registrar el usuario
        console.log('intento de login:', { username, email, password })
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
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            error={Boolean(usernameError)}
                            helperText={usernameError}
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