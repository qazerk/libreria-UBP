from fastapi import APIRouter

router = APIRouter(prefix="/health", tags=["Salud"])

@router.get("")
def check_health():
    return {"status": "libreria abierta!"}