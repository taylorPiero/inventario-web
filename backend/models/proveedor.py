from pydantic import BaseModel


class Proveedor(BaseModel):

    nombre: str
    telefono: str | None = None
    correo: str | None = None
    direccion: str | None = None


