from fastapi import FastAPI

from app.routers.router_salud import router as router_salud

# instancia generla de la aplicacion
app = FastAPI()

# agrego rutas adicionales
app.include_router(router_salud)