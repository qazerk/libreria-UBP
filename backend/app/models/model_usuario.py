from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship
from pydantic import EmailStr
from sqlalchemy import orm

class Usuario(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre_completo: str
    email: EmailStr = Field(unique=True, index=True)
    hash_password: str
    token_version: int = Field(default=1)
    libros: List["Libro"] = Relationship(
        sa_relationship=orm.relationship(
            "Libro",
            back_populates="usuario",
            cascade="all, delete-orphan"
        )
    )