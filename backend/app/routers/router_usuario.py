from fastapi import APIRouter

from app.schemas.shcema_usuario import UsuarioCreate, UsuarioResponse
from app.services import service_usuario


router = APIRouter(prefix="/usuario", tags=["Usuarios"])

@router.post("/singup", response_model=UsuarioResponse, status_code=201)
def user_singup(nuevo_usuario: UsuarioCreate):
    return service_usuario.crear_usuario(nuevo_usuario=nuevo_usuario)