from fastapi import APIRouter, HTTPException, status, Response
from fastapi.params import Depends
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import EmailStr

from app.schemas.shcema_usuario import UsuarioCreate, UsuarioResponse, Token, TokenData, UsuarioUpdate
from app.services import service_usuario
from app.routers.dependencias import crear_token, obtener_usuario_actual


router = APIRouter(prefix="/usuario", tags=["Usuarios"])

@router.post("/singup", response_model=UsuarioResponse, status_code=201)
def usiario_singup(nuevo_usuario: UsuarioCreate):
    usuario = service_usuario.obtener_usuario_por_email(nuevo_usuario.email)
    if usuario:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email ya registrado")

    return service_usuario.crear_usuario(nuevo_usuario=nuevo_usuario)

@router.post("/login", response_model=Token)
def usuario_login(credenciales: OAuth2PasswordRequestForm = Depends()):
    usuario = service_usuario.obtener_usuario_por_email(credenciales.username)
    if not usuario:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Email no registrado")

    if not service_usuario.verificar_password(credenciales.password, usuario.hash_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Contraseña incorrecta")

    datos_token = {
        "email": usuario.email,
        "usuario_id": usuario.id,
        "token_version": usuario.token_version
    }
    return Token(
        access_token=crear_token(datos_token),
        token_type="bearer"
    )

@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
def usuario_logout(usuario_logeado: TokenData = Depends(obtener_usuario_actual)):
    match service_usuario.usuario_logout(usuario_logeado.usuario_id):
        case 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="El usuario no existe")
        case 1:
            return Response(status_code=status.HTTP_204_NO_CONTENT)

@router.get("/buscar", response_model=UsuarioResponse)
def obtener_usuario_por_email(
        email: EmailStr,
        usuario_logeado: TokenData = Depends(obtener_usuario_actual)
):
    usuario = service_usuario.obtener_usuario_por_email(email)
    if not usuario:
        raise  HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Email no registrado")

    return UsuarioResponse.model_validate(usuario)

@router.get("/{usuario_id}", response_model=UsuarioResponse)
def obtener_usuario_por_id(
        usuario_id: int,
        usuario_logeado: TokenData = Depends(obtener_usuario_actual)
):
    usuario = service_usuario.obtener_usuario_por_id(usuario_id)
    if not usuario:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usaurio no encontrado")

    return UsuarioResponse.model_validate(usuario)

@router.patch("/", status_code=status.HTTP_204_NO_CONTENT)
def actualizar_usuario(
        usuario_data: UsuarioUpdate,
        usuario_logeado: TokenData = Depends(obtener_usuario_actual)
):
    match service_usuario.patch_usuario(
        usuario_id=usuario_logeado.usuario_id,
        datos_nuevos=usuario_data
    ):
        case 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="El usuario no existe")
        case 1:
            return Response(status_code=status.HTTP_204_NO_CONTENT)

@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_usuario_logueado(usuario_logeado: TokenData = Depends(obtener_usuario_actual)):
    match service_usuario.eliminar_usuario(usuario_logeado.usuario_id):
        case 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="El usuario no existe")
        case 1:
            return Response(status_code=status.HTTP_204_NO_CONTENT)