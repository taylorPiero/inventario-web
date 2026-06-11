from pydantic import BaseModel
from typing import Optional


class Compra(BaseModel):

    id_proveedor: Optional[int] = None
    id_producto: Optional[int] = None

    cantidad: int
    costo_unitario: float
    id_usuario: int

    precio_venta: Optional[float] = None

    nuevo_proveedor: Optional[str] = None
    nuevo_proveedor_telefono: Optional[str] = None
    nuevo_proveedor_correo: Optional[str] = None
    nuevo_proveedor_direccion: Optional[str] = None

    nuevo_producto: Optional[str] = None
    nuevo_codigo: Optional[str] = None
    nueva_marca: Optional[str] = None

    id_categoria: Optional[int] = None
    nueva_categoria: Optional[str] = None