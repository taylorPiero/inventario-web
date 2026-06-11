from pydantic import BaseModel

class Venta(BaseModel):

    id_producto: int
    cantidad: int
    id_usuario: int