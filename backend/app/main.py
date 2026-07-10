from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.routers.router_salud import router as router_salud
from app.routers.router_usuario import router as router_usuario
from app.routers.router_libro import router as router_liro
from app.db import crear_tablas
from app.models.model_usuario import Usuario
from app.models.model_libro import Libro

@asynccontextmanager
async def lifespan(app: FastAPI):
    crear_tablas()
    yield

# instancia generla de la aplicacion
app = FastAPI(lifespan=lifespan)

# agrego rutas adicionales
app.include_router(router_salud)
app.include_router(router_usuario)
app.include_router(router_liro)