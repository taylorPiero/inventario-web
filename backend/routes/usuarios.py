from fastapi import APIRouter
from sqlalchemy import text

from database import engine
from models.usuario import Usuario, Login


router = APIRouter()


@router.get("/usuarios")
def obtener_usuarios():

    connection = engine.connect()

    query = text("""
        SELECT
            id_usuario,
            nombre,
            usuario,
            rol,
            estado,
            fecha_creacion
        FROM usuarios
        ORDER BY id_usuario DESC
    """)

    result = connection.execute(query)

    usuarios = []

    for row in result:
        usuarios.append({
            "id_usuario": row.id_usuario,
            "nombre": row.nombre,
            "usuario": row.usuario,
            "rol": row.rol,
            "estado": row.estado,
            "fecha_creacion": str(row.fecha_creacion)
        })

    connection.close()

    return usuarios


@router.post("/usuarios")
def crear_usuario(usuario: Usuario):

    connection = None

    try:

        connection = engine.connect()

        query = text("""
            INSERT INTO usuarios
            (
                nombre,
                usuario,
                password,
                rol
            )
            VALUES
            (
                :nombre,
                :usuario,
                :password,
                :rol
            )
        """)

        connection.execute(query, {
            "nombre": usuario.nombre,
            "usuario": usuario.usuario,
            "password": usuario.password,
            "rol": usuario.rol
        })

        connection.commit()

        return {
            "mensaje": "Usuario creado correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()


@router.post("/login")
def login(datos: Login):

    connection = engine.connect()

    usuario = connection.execute(
        text("""
            SELECT
                id_usuario,
                nombre,
                usuario,
                rol,
                estado
            FROM usuarios
            WHERE usuario = :usuario
            AND password = :password
        """),
        {
            "usuario": datos.usuario,
            "password": datos.password
        }
    ).fetchone()

    connection.close()

    if not usuario:
        return {
            "error": "Usuario o contraseña incorrectos"
        }

    if usuario.estado != "ACTIVO":
        return {
            "error": "El usuario está inactivo"
        }

    return {
        "mensaje": "Login correcto",
        "usuario": {
            "id_usuario": usuario.id_usuario,
            "nombre": usuario.nombre,
            "usuario": usuario.usuario,
            "rol": usuario.rol
        }
    }


@router.put("/usuarios/desactivar/{id}")
def desactivar_usuario(id: int):

    connection = None

    try:
        connection = engine.connect()

        connection.execute(
            text("""
                UPDATE usuarios
                SET estado = 'INACTIVO'
                WHERE id_usuario = :id
            """),
            {"id": id}
        )

        connection.commit()

        return {"mensaje": "Usuario desactivado correctamente"}

    except Exception as e:
        return {"error": str(e)}

    finally:
        if connection:
            connection.close()


@router.put("/usuarios/reactivar/{id}")
def reactivar_usuario(id: int):

    connection = None

    try:
        connection = engine.connect()

        connection.execute(
            text("""
                UPDATE usuarios
                SET estado = 'ACTIVO'
                WHERE id_usuario = :id
            """),
            {"id": id}
        )

        connection.commit()

        return {"mensaje": "Usuario reactivado correctamente"}

    except Exception as e:
        return {"error": str(e)}

    finally:
        if connection:
            connection.close()