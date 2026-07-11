from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from datetime import datetime, timedelta, timezone
import jwt
from jwt.exceptions import InvalidTokenError
from app.schemas.shcema_usuario import TokenData
from app.core.config import settings
from app.services import service_usuario
from app.services.service_usuario import obtener_usuario_por_id

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="usuario/login")

def crear_token(data: dict) -> str:
    datos_a_encriptar = data.copy()
    tiempo_expiracion = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    datos_a_encriptar.update({"exp": tiempo_expiracion})

    return jwt.encode(datos_a_encriptar, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

def obtener_usuario_actual(token: str = Depends(oauth2_scheme)) -> TokenData:
    credential_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="No se pudieron validar las credenciales o token expirado",
        headers={"WWW-Authenticate": "Bearer"}
    )

    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        email: str = payload.get("email")
        usuario_id: int = payload.get("usuario_id")
        token_version: int = payload.get("token_version")

        if not email or not usuario_id or token_version is None:
            raise credential_exception

        usuario_db = service_usuario.obtener_usuario_por_id(usuario_id)
        if not usuario_db:
            raise credential_exception

        if token_version < usuario_db.token_version:
            raise credential_exception

        token_data = TokenData(
            email=email,
            usuario_id=usuario_id,
            token_version=token_version
        )

    except InvalidTokenError:
        raise credential_exception

    return token_data