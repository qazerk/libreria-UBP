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

    class Config:
        from_attributes = True