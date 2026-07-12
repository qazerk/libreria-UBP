import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
    const { isAuthenticated, logoutUser } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logoutUser()
        navigate('/login')
    }

    return (
        <AppBar position="static" elevation={2}>
            <Toolbar>
                {/* Ícono y Título de la app (actúa como link a Home) */}
                <Box 
                    component={RouterLink} 
                    to="/" 
                    sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit', flexGrow: 1 }}
                >
                    <MenuBookIcon sx={{ mr: 1 }} />
                    <Typography variant="h6" component="div">
                        Librería UBP
                    </Typography>
                </Box>

                {isAuthenticated ? (
                    <>
                        {/* Botón de Mis Libros (Visible solo si está logueado) */}
                        <Button 
                            color="inherit" 
                            component={RouterLink} 
                            to="/mis-libros"
                            variant="outlined"
                            sx={{ mr: 1, borderColor: 'rgba(255,255,255,0.5)', '&:hover': { borderColor: 'white' } }}
                        >
                            Mis Libros
                        </Button>

                        {/* Botón de Desconectar (Visible solo si está logueado) */}
                        <Button 
                            color="error" 
                            onClick={handleLogout}
                            variant="contained"
                            sx={{ fontWeight: 'bold' }}
                        >
                            Desconectar
                        </Button>
                    </>
                ) : (
                    <>
                        {/* Botón de Login que redirige a /login */}
                        <Button 
                            color="inherit" 
                            component={RouterLink} 
                            to="/login"
                            variant="outlined"
                            sx={{ mr: 1, borderColor: 'rgba(255,255,255,0.5)', '&:hover': { borderColor: 'white' } }}
                        >
                        Ingresar
                        </Button>

                        {/* Botón de Sign Up que redirige a /signup */}
                        <Button 
                            color="inherit" 
                            component={RouterLink} 
                            to="/signup"
                            variant="outlined"
                            sx={{ borderColor: 'rgba(255,255,255,0.5)', '&:hover': { borderColor: 'white' } }}
                        >
                        Registrarse
                        </Button>
                    </>
                )}
            </Toolbar>
        </AppBar>
    )
}