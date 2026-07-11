from typing import Optional
from sqlmodel import Field, SQLModel, Relationship
from sqlalchemy import orm

class Libro(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str
    descripcion: str
    usuario_id: int = Field(foreign_key="usuario.id", ondelete="CASCADE")
    usuario: Optional["Usuario"] = Relationship(
        sa_relationship=orm.relationship("Usuario",back_populates="libros")
    )