from fastapi import APIRouter, status, Response, Query, HTTPException
from fastapi.params import Depends

from app.routers.dependencias import obtener_usuario_actual
from app.schemas.schema_libro import LibroCreate, PaginaLibrosResponse, LibroUpdate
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

@router.get("/", response_model=PaginaLibrosResponse)
def listar_mis_libros(
        pagina: int = Query(default=1, ge=1, description="Pagina a consultar"),
        usuario_actual: TokenData = Depends(obtener_usuario_actual)
):
    respuesta = service_libro.obtener_libros_paginados(
        usuario_id=usuario_actual.usuario_id,
        pagina=pagina,
        limite=10
    )
    return respuesta

@router.patch("/{libro_id}", status_code=status.HTTP_204_NO_CONTENT)
def actualizar_libro(
        libro_id: int,
        libro_data: LibroUpdate,
        usuario_actual: TokenData = Depends(obtener_usuario_actual)
):
    match service_libro.patch_libro(libro_id, usuario_actual.usuario_id, libro_data):
        case -1:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="El libro no le pertenece")
        case 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="El libro no existe")
        case 1:
            return Response(status_code=status.HTTP_204_NO_CONTENT)

@router.delete("/{libro_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_libro(
        libro_id: int,
        usuario_actual: TokenData = Depends(obtener_usuario_actual)
):
    match service_libro.delete_libro(libro_id, usuario_actual.usuario_id):
        case - 1:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="El libro no le pertenece")
        case 0:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="El libro no existe")
        case 1:
            return Response(status_code=status.HTTP_204_NO_CONTENT)