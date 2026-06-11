from fastapi import APIRouter
from sqlalchemy import text

from database import engine
from models.proveedor import Proveedor


router = APIRouter()


@router.get("/proveedores")
def obtener_proveedores():

    connection = engine.connect()

    query = text("""
        SELECT *
        FROM proveedores
    """)

    result = connection.execute(query)

    proveedores = []

    for row in result:

        proveedores.append({
            "id_proveedor": row.id_proveedor,
            "nombre": row.nombre,
            "telefono": row.telefono,
            "correo": row.correo,
            "direccion": row.direccion,
            "estado": row.estado
        })

    connection.close()

    return proveedores


@router.post("/proveedores")
def crear_proveedor(proveedor: Proveedor):

    connection = engine.connect()

    query = text("""
        INSERT INTO proveedores
        (nombre, telefono, correo, direccion, estado)
        VALUES
        (:nombre, :telefono, :correo, :direccion)
    """)

    connection.execute(query, {
        "nombre": proveedor.nombre,
        "telefono": proveedor.telefono,
        "correo": proveedor.correo,
        "direccion": proveedor.direccion
    })

    connection.commit()
    connection.close()

    return {"mensaje": "Proveedor creado correctamente"}


@router.put("/proveedores/{id}")
def actualizar_proveedor(id: int, proveedor: Proveedor):

    connection = engine.connect()

    query = text("""
        UPDATE proveedores
        SET
            nombre = :nombre,
            telefono = :telefono,
            correo = :correo,
            direccion = :direccion
        WHERE id_proveedor = :id
    """)

    connection.execute(query, {
        "id": id,
        "nombre": proveedor.nombre,
        "telefono": proveedor.telefono,
        "correo": proveedor.correo,
        "direccion": proveedor.direccion
    })

    connection.commit()
    connection.close()

    return {"mensaje": "Proveedor actualizado correctamente"}


@router.delete("/proveedores/{id}")
def eliminar_proveedor(id: int):

    connection = None

    try:

        connection = engine.connect()

        query = text("""
            UPDATE proveedores
            SET estado = 'INACTIVO'
            WHERE id_proveedor = :id
        """)

        connection.execute(query, {
            "id": id
        })

        connection.commit()

        return {
            "mensaje": "Proveedor desactivado correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()


@router.put("/proveedores/reactivar/{id}")
def reactivar_proveedor(id: int):

    connection = engine.connect()

    connection.execute(
        text("""
            UPDATE proveedores
            SET estado = 'ACTIVO'
            WHERE id_proveedor = :id
        """),
        {"id": id}
    )

    connection.commit()
    connection.close()

    return {
        "mensaje": "Proveedor reactivado correctamente"
    }


@router.get("/proveedores/buscar/{nombre}")
def buscar_proveedor(nombre: str):

    connection = engine.connect()

    proveedor = connection.execute(
        text("""
            SELECT
                id_proveedor,
                nombre,
                telefono,
                correo,
                direccion
            FROM proveedores
            WHERE LOWER(nombre) = LOWER(:nombre)
        """),
        {
            "nombre": nombre
        }
    ).fetchone()

    connection.close()

    if not proveedor:
        return None

    return {
        "id_proveedor": proveedor.id_proveedor,
        "nombre": proveedor.nombre,
        "telefono": proveedor.telefono,
        "correo": proveedor.correo,
        "direccion": proveedor.direccion
    }