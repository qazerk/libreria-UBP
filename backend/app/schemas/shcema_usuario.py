from pydantic import BaseModel, EmailStr, Field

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