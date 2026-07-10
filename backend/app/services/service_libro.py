from sqlmodel import Session, select, func
from math import ceil

from app.db import engine
from app.models.model_libro import Libro
from app.schemas.schema_libro import LibroCreate, LibroUpdate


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

def obtener_libros_paginados(usuario_id:int, pagina: int, limite: int = 10):
    offset = (pagina - 1) * limite

    with Session(engine) as db:
        total_libros_query = (
            select(func.count(Libro.id))
            .where(Libro.usuario_id == usuario_id)
        )
        total_libros = db.exec(total_libros_query).one()

        libros_pagina_query = (
            select(Libro)
            .where(Libro.usuario_id == usuario_id)
            .offset(offset)
            .limit(limite)
        )
        libros_pagina = db.exec(libros_pagina_query).all()

        total_paginas = ceil(total_libros / limite) if total_libros > 0 else 1

        return {
            "total_registros": total_libros,
            "total_paginas": total_paginas,
            "pagina_actual": pagina,
            "datos": libros_pagina
        }

def patch_libro(libro_id: int, usuario_id: int, datos_nuevos: LibroUpdate) -> int:
    with Session(engine) as db:
        libro_db = db.get(Libro, libro_id)
        if not libro_db:
            return 0

        if libro_db.usuario_id != usuario_id:
            return -1

        info_para_actualizar = datos_nuevos.model_dump(exclude_unset=True)
        for campo, valor in info_para_actualizar.items():
            setattr(libro_db, campo, valor)

        db.add(libro_db)
        db.commit()

        return 1

def delete_libro(libro_id: int, usuario_id: int) -> int:
    with Session(engine) as db:
        libro_db = db.get(Libro, libro_id)
        if not libro_db:
            return 0

        if libro_db.usuario_id != usuario_id:
            return -1

        db.delete(libro_db)
        db.commit()

        return 1