from fastapi import FastAPI
from contextlib import asynccontextmanager

from starlette.middleware.cors import CORSMiddleware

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

descripcion_api = """
🚀 **Librería UBP API** te permite gestionar de forma segura tu colección de libros.

### Funcionalidades:
* **Usuarios:** Registro, Login, perfil propio y Logout seguro con revocación de tokens.
* **Libros:** CRUD completo con paginación inteligente y protección de autoría.

_Desarrollado con FastAPI, SQLModel y Postgres._
"""

# instancia generla de la aplicacion
app = FastAPI(
    title="Libreria UBP",
    description=descripcion_api,
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# agrego rutas adicionales
app.include_router(router_salud)
app.include_router(router_usuario)
app.include_router(router_liro)