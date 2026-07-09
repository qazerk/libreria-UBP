from fastapi import APIRouter, HTTPException
from pydantic import EmailStr

from app.schemas.shcema_usuario import UsuarioCreate, UsuarioResponse
from app.services import service_usuario


router = APIRouter(prefix="/usuario", tags=["Usuarios"])

@router.post("/singup", response_model=UsuarioResponse, status_code=201)
def usiario_singup(nuevo_usuario: UsuarioCreate):
    usuario = service_usuario.obtener_usuario_por_email(nuevo_usuario.email)
    if usuario:
        raise HTTPException(status_code=400, detail="Email ya registrado")

    return service_usuario.crear_usuario(nuevo_usuario=nuevo_usuario)

@router.get("/buscar", response_model=UsuarioResponse)
def obtener_usuario_por_email(email: EmailStr):
    usuario = service_usuario.obtener_usuario_por_email(email)
    if not usuario:
        raise  HTTPException(status_code=404, detail="Usaurio no encontrado")

    return UsuarioResponse.model_validate(usuario)

@router.get("/{usuario_id}", response_model=UsuarioResponse)
def obtener_usuario_por_id(usuario_id: int):
    usuario = service_usuario.obtener_usuario_por_id(usuario_id)
    if not usuario:
        raise HTTPException(status_code=404, detail="Usaurio no encontrado")

    return UsuarioResponse.model_validate(usuario)