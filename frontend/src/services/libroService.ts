import api from './api'
import type { PaginaLibrosResponse, LibroCreate, LibroResponse, LibroUpdate } from '../models/libro.types'

export const libroService = {
    getMisLibros: async (pagina: number): Promise<PaginaLibrosResponse> => {
        const response = await api.get<PaginaLibrosResponse>(`/libro/`, {
            params: {
                pagina: pagina + 1
            }
        })

        return response.data
    },

    createLibro: async (libro: LibroCreate): Promise<LibroResponse> => {
        const response = await api.post<LibroResponse>('/libro', libro)
        
        return response.data
    },

    updateLibro: async (id: number, libro: LibroUpdate): Promise<void> => {
        await api.patch<void>(`/libro/${id}`, libro)
    },

    deleteLibro: async (id:number): Promise<void> => {
        await api.delete<void>(`/libro/${id}`)
    }
}