import api from './api'
import type { UsuarioLogin, Token, UsuarioCreate } from '../models/auth.types'

export const authService = {
    login: async (credenciales: UsuarioLogin): Promise<Token> => {
        const formData = new URLSearchParams()
        formData.append('username', credenciales.email)
        formData.append('password', credenciales.password)

        const respuesta = await api.post<Token>('/usuario/login', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        })

        return respuesta.data
    },

    signup: async (userData: UsuarioCreate): Promise<void> => {
        await api.post('/usuario/signup', userData)
    },

    logout: async (): Promise<void> => {
        await api.post('/usuario/logout')
    }
}