from typing import Optional
from sqlmodel import Field, SQLModel, Relationship
from app.models.model_usuario import Usuario


class Libro(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str
    descripcion: str
    propietario: int = Field(foreign_key="usuario.id")
    usuario: Optional[Usuario] = Relationship(back_populates="libros")