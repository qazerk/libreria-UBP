from sqlmodel import Session, select
from typing import Optional
import bcrypt

from app.db import engine
from app.models.model_usuario import Usuario
from app.schemas.shcema_usuario import UsuarioCreate, UsuarioResponse, UsuarioUpdate


def obtener_hash_password(password: str) -> str:
    password_bytes = password.encode('utf-8')
    sal = bcrypt.gensalt()
    hash_bytes = bcrypt.hashpw(password_bytes, sal)
    return hash_bytes.decode('utf-8')

def obtener_usuario_por_email(email: str) -> Optional[Usuario]:
    with Session(engine) as db:
        query = select(Usuario).where(Usuario.email == email)
        resultado = db.exec(query).first()

        if resultado:
            db.expunge(resultado)

    return resultado

def obtener_usuario_por_id(usuario_id: int) -> Optional[Usuario]:
    with Session(engine) as db:
        usuario = db.get(Usuario, usuario_id)

        if usuario:
            db.expunge(usuario)

    return usuario

def crear_usuario(nuevo_usuario: UsuarioCreate) -> UsuarioResponse:
    with Session(engine) as db:
        usuario_insert = Usuario(
            nombre_completo=nuevo_usuario.nombre_completo,
            email=nuevo_usuario.email,
            hash_password=obtener_hash_password(nuevo_usuario.password)
        )

        db.add(usuario_insert)
        db.commit()
        db.refresh(usuario_insert)

        return UsuarioResponse.model_validate(usuario_insert)

def patch_usuario(usuario_id: int, datos_nuevos: UsuarioUpdate) -> int:
    with Session(engine) as db:
        usuario_db = db.get(Usuario, usuario_id)
        if not usuario_db:
            return 0

        info_para_actualziar = datos_nuevos.model_dump(exclude_unset=True)
        if "password" in info_para_actualziar:
            password_str = info_para_actualziar.pop("password")
            usuario_db.hash_password = obtener_hash_password(password_str)
            usuario_db.token_version += 1

        for campo, valor in info_para_actualziar.items():
            setattr(usuario_db, campo, valor)

        db.add(usuario_db)
        db.commit()

        return 1

def eliminar_usuario(usuario_id: int) -> int:
    with Session(engine) as db:
        usuario_db = db.get(Usuario, usuario_id)
        if not usuario_db:
            return 0

        db.delete(usuario_db)
        db.commit()

        return 1

def verificar_password(password: str, hash_password: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hash_password.encode('utf-8'))

def usuario_logout(usuario_id: int) -> int:
    with Session(engine) as db:
        usuario_db = db.get(Usuario, usuario_id)
        if not usuario_db:
            return 0

        usuario_db.token_version += 1

        db.add(usuario_db)
        db.commit()

        return 1