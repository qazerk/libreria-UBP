from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class UsuarioCreate(BaseModel):
    nombre_completo: str = Field(
        ...,
        min_length=3,
        max_length=50,
        description="Nombre del usuario"
    )
    email: EmailStr
    password: str = Field(
        ...,
        min_length=8,
        max_length=16,
        description="Contraseña de entre 8 y 16 caracteres"
    )

class UsuarioLogin(BaseModel):
    email: EmailStr
    password: str = Field(
        ...,
        min_length=8,
        max_length=16,
        description="Contraseña de entre 8 y 16 caracteres"
    )

class UsuarioResponse(BaseModel):
    id: int
    nombre_completo: str
    email: EmailStr

    class Config:
        from_attributes = True

class UsuarioUpdate(BaseModel):
    nombre_completo: Optional[str] = Field(
        default=None,
        min_length=3,
        max_length=50,
        description="Nombre del usuario modificado"
    )
    email: Optional[EmailStr] = Field(
        default=None,
        description="Nuevo email del usuario"
    )
    password: Optional[str] = Field(
        default=None,
        min_length=8,
        max_length=16,
        description="Contraseña de entre 8 y 16 caracteres"
    )

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    usuario_id: Optional[int] = None
    email: Optional[str] = None
    token_version: Optional[int] = None