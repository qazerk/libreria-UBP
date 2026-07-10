from typing import List, Optional

from pydantic import BaseModel, Field

class LibroCreate(BaseModel):
    nombre: str = Field(
        ...,
        max_length=30,
        description="Nombre del libro"
    )
    descripcion: str = Field(
        ...,
        min_length=10,
        max_length=100,
        description="Descripcion del libro"
    )

class LibroResponse(BaseModel):
    id: int = Field(...)
    nombre: str = Field(
        ...,
        max_length=30,
        description="Nombre del libro"
    )
    descripcion: str = Field(
        ...,
        min_length=10,
        max_length=100,
        description="Descripcion del libro"
    )

    class Config:
        from_attributes = True

class PaginaLibrosResponse(BaseModel):
    total_registros: int
    total_paginas: int
    pagina_actual: int
    datos: List[LibroResponse]

class LibroUpdate(BaseModel):
    nombre: Optional[str] = Field(
        default=None,
        max_length=30,
        description="Nuevo nombre del libro (opcional)"
    )
    descripcion: Optional[str] = Field(
        default=None,
        min_length=10,
        max_length=100,
        description="Nueva descripción del libro (opcional)"
    )