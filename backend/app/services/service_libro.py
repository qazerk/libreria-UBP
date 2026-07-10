from sqlmodel import Session
from typing import Optional

from app.db import engine
from app.models.model_libro import Libro
from app.schemas.schema_libro import LibroCreate

def crear_libro(nuevo_libro: LibroCreate, usuario_actual: int) -> Libro:
    with Session(engine) as db:
        libro_insert = Libro(
            nombre=nuevo_libro.nombre,
            descripcion=nuevo_libro.descripcion,
            usuario_id=usuario_actual
        )

        db.add(libro_insert)
        db.commit()
        db.refresh(libro_insert)

        return libro_insert