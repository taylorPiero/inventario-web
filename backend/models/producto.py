from pydantic import BaseModel


class Producto(BaseModel):

    nombre: str
    codigo: str
    marca: str
    precio_compra: float
    precio_venta: float
    stock: int
    id_categoria: int