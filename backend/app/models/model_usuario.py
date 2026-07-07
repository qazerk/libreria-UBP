from typing import Optional
from sqlmodel import Field, SQLModel
from pydantic import EmailStr, field_validator

class Usuario(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre_completo: str
    email: EmailStr = Field(unique=True, index=True)
    hash_password: str

    @field_validator("nombre_completo")
    @classmethod
    def validar_nombre(cls, nombre: str) -> str:
        if len(nombre) < 3:
            raise ValueError("El nombre debe tener al menos 3 caracteres")
        return nombre