from fastapi import APIRouter
from sqlalchemy import text

from database import engine

from models.categoria import Categoria


router = APIRouter()


@router.get("/categorias")
def obtener_categorias():

    connection = engine.connect()

    query = text("SELECT * FROM categorias")

    result = connection.execute(query)

    categorias = []

    for row in result:

        categorias.append({
            "id_categoria": row.id_categoria,
            "nombre": row.nombre
        })

    connection.close()

    return categorias


@router.post("/categorias")
def crear_categoria(categoria: Categoria):

    connection = engine.connect()

    query = text("""

        INSERT INTO categorias (nombre)
        VALUES (:nombre)

    """)

    connection.execute(query, {
        "nombre": categoria.nombre
    })

    connection.commit()

    connection.close()

    return {"mensaje": "Categoría creada"}


@router.put("/categorias/{id}")
def actualizar_categoria(id: int, categoria: Categoria):

    connection = None

    try:

        connection = engine.connect()

        query = text("""

            UPDATE categorias

            SET nombre = :nombre

            WHERE id_categoria = :id

        """)

        connection.execute(query, {
            "id": id,
            "nombre": categoria.nombre
        })

        connection.commit()

        return {
            "mensaje": "Categoría actualizada correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()


@router.delete("/categorias/{id}")
def eliminar_categoria(id: int):

    connection = None

    try:

        connection = engine.connect()

        query = text("""

            DELETE FROM categorias

            WHERE id_categoria = :id

        """)

        connection.execute(query, {
            "id": id
        })

        connection.commit()

        return {
            "mensaje": "Categoría eliminada correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()