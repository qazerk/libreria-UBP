from __future__ import annotations
from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship
from pydantic import EmailStr, field_validator

class Usuario(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre_completo: str
    email: EmailStr = Field(unique=True, index=True)
    hash_password: str
    libros: List["Libro"] = Relationship(back_populates="usuario")

    @field_validator("nombre_completo")
    @classmethod
    def validar_nombre(cls, nombre: str) -> str:
        if len(nombre) < 3:
            raise ValueError("El nombre debe tener al menos 3 caracteres")
        return nombre