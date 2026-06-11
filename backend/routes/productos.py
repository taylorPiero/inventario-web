from fastapi import APIRouter
from sqlalchemy import text

from database import engine

from models.producto import Producto


router = APIRouter()


@router.get("/productos")
def obtener_productos():

    connection = engine.connect()

    query = text("""

        SELECT
            p.*,
            c.nombre AS categoria

        FROM productos p

        LEFT JOIN categorias c
        ON p.id_categoria = c.id_categoria

    """)
    result = connection.execute(query)

    productos = []

    for row in result:

        productos.append({
            "id_producto": row.id_producto,
            "nombre": row.nombre,
            "codigo": row.codigo,
            "marca": row.marca,
            "precio_compra": float(row.precio_compra or 0),
            "precio_venta": float(row.precio_venta or 0),
            "ganancia": float(row.precio_venta or 0) - float(row.precio_compra or 0),
            "stock": row.stock,
            "id_categoria": row.id_categoria,
            "categoria": row.categoria,
            "estado":row.estado
        })

    connection.close()

    return productos


@router.post("/productos")
def crear_producto(producto: Producto):

    connection = None

    try:

        connection = engine.connect()

        query = text("""

            INSERT INTO productos
            (nombre, codigo, marca, precio_compra, precio_venta, stock, id_categoria)

            VALUES
            (:nombre, :codigo, :marca, :precio_compra, :precio_venta, :stock, :id_categoria)

        """)

        connection.execute(query, {
            "nombre": producto.nombre,
            "codigo": producto.codigo,
            "marca": producto.marca,
            "precio_compra": producto.precio_compra,
            "precio_venta": producto.precio_venta,
            "stock": producto.stock,
            "id_categoria": producto.id_categoria
        })

        connection.commit()

        return {
            "mensaje": "Producto creado correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()



@router.put("/productos/{id}")
def actualizar_producto(id: int, producto: Producto):

    connection = None

    try:

        connection = engine.connect()

        query = text("""

            UPDATE productos

            SET
                nombre = :nombre,
                codigo = :codigo,
                marca = :marca,
                precio_compra = :precio_compra,
                precio_venta = :precio_venta,
                stock = :stock,
                id_categoria = :id_categoria

            WHERE id_producto = :id

        """)

        connection.execute(query, {
            "id": id,
            "nombre": producto.nombre,
            "codigo": producto.codigo,
            "marca": producto.marca,
            "precio_compra": producto.precio_compra,
            "precio_venta": producto.precio_venta,
            "stock": producto.stock,
            "id_categoria": producto.id_categoria
        })

        connection.commit()

        return {
            "mensaje": "Producto actualizado correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()


@router.delete("/productos/{id}")
def eliminar_producto(id: int):

    connection = None

    try:

        connection = engine.connect()

        query = text("""
            UPDATE productos
            SET estado = 'INACTIVO'
            WHERE id_producto = :id
        """)

        connection.execute(query, {
            "id": id
        })

        connection.commit()

        return {
            "mensaje": "Producto desactivado correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()


@router.get("/productos/stock-bajo")
def productos_stock_bajo():

    connection = engine.connect()

    query = text("""

        SELECT
            id_producto,
            nombre,
            stock

        FROM productos

        WHERE stock <= 5
        AND estado = 'ACTIVO'

        ORDER BY stock ASC

    """)

    result = connection.execute(query)

    productos = []

    for row in result:

        productos.append({
            "id_producto": row.id_producto,
            "nombre": row.nombre,
            "stock": row.stock
        })

    connection.close()

    return productos


@router.put("/productos/reactivar/{id}")
def reactivar_producto(id: int):

    connection = None

    try:

        connection = engine.connect()

        query = text("""
            UPDATE productos
            SET estado = 'ACTIVO'
            WHERE id_producto = :id
        """)

        connection.execute(query, {
            "id": id
        })

        connection.commit()

        return {
            "mensaje": "Producto reactivado correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()