from pydantic import BaseModel


class Usuario(BaseModel):
    nombre: str
    usuario: str
    password: str
    rol: str


class Login(BaseModel):
    usuario: str
    password: str