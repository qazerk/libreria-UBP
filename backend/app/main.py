from fastapi import FastAPI
from contextlib import asynccontextmanager
from app.routers.router_salud import router as router_salud
from app.db import crear_tablas
from app.models.model_usuario import Usuario

@asynccontextmanager
async def lifespan(app: FastAPI):
    crear_tablas()

# instancia generla de la aplicacion
app = FastAPI()

# agrego rutas adicionales
app.include_router(router_salud)