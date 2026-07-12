export interface LibroResponse {
    id: number
    nombre: string
    descripcion: string
}

export interface PaginaLibrosResponse {
    total_registros: number
    total_paginas: number
    pagina_actual: number
    datos: LibroResponse[]
}

export interface LibroCreate {
    nombre: string
    descripcion: string
}

export interface LibroUpdate {
    nombre?: string | null
    descripcion?: string | null
}