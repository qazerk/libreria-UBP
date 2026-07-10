from fastapi import APIRouter, status, Response
from fastapi.params import Depends

from app.routers.dependencias import obtener_usuario_actual
from app.schemas.schema_libro import LibroCreate
from app.schemas.shcema_usuario import TokenData
from app.services import service_libro

router = APIRouter(prefix="/libro", tags=["Libros"])

@router.post("", status_code=status.HTTP_204_NO_CONTENT)
def crear_libro(
        nuevo_libro: LibroCreate,
        usuario_actual: TokenData = Depends(obtener_usuario_actual)
):
    service_libro.crear_libro(nuevo_libro, usuario_actual.usuario_id)

    return Response(status_code=status.HTTP_204_NO_CONTENT)