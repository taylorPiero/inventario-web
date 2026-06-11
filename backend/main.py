from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.productos import router as productos_router
from routes.categorias import router as categorias_router
from routes.ventas import router as ventas_router
from routes.dashboard import router as dashboard_router
from routes.proveedores import router as proveedores_router
from routes.compras import router as compras_router
from routes.reportes import router as reportes_router
from routes.usuarios import router as usuarios_router


app = FastAPI()


app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)


@app.get("/")
def inicio():

    return {
        "mensaje": "Sistema Inventario funcionando"
    }


app.include_router(productos_router)
app.include_router(categorias_router)
app.include_router(ventas_router)
app.include_router(dashboard_router)
app.include_router(proveedores_router)
app.include_router(compras_router)
app.include_router(reportes_router)
app.include_router(usuarios_router)