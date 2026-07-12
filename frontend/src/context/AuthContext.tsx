import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/authService'
import type { UsuarioLogin, UsuarioCreate } from '../models/auth.types'

interface AuthContextType {
    isAuthenticated: boolean
    token: string | null
    loginUser: (credentials: UsuarioLogin) => Promise<void>
    registerUser: (userData: UsuarioCreate) => Promise<void>
    logoutUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(Boolean(token))

    useEffect(() => {
        setIsAuthenticated(Boolean(token))
    }, [token])

    const loginUser = async (credentials: UsuarioLogin) => {
        try {
            const data = await authService.login(credentials)
            localStorage.setItem('token', data.access_token)
            setToken(data.access_token)
        } catch (error) {
            console.error('Error en el login del AuthProvider:', error)
            throw error
        }
    }

    const registerUser = async (userData: UsuarioCreate) => {
        try {
            await authService.signup(userData)
        } catch (error) {
            console.error('Error en el registro del AuthProvider:', error)
            throw error
        }
    }

    const logoutUser = async () => {
        try {
            await authService.logout()
        } catch (error) {
            console.warn('El backend no pudo procesar el logout o el token ya expiró:', error)
        } finally {
            localStorage.removeItem('token')
            setToken(null)
        }
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, loginUser, registerUser, logoutUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider')
    }

    return context
}