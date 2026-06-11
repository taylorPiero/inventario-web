from fastapi import APIRouter
from sqlalchemy import text


from database import engine
from models.venta import Venta

router = APIRouter()


@router.post("/ventas")
def registrar_venta(venta: Venta):

    connection = None

    try:

        connection = engine.connect()

        # Buscar producto
        query_producto = text("""

            SELECT
                nombre,
                precio_venta,
                stock,
                estado

            FROM productos

            WHERE id_producto = :id_producto

        """)

        result = connection.execute(
            query_producto,
            {
                "id_producto": venta.id_producto
            }
        ).fetchone()

        if not result:

            return {
                "error": "Producto no encontrado"
            }

        if result.estado == "INACTIVO":
            return {
                "error": "No se puede vender un producto inactivo"
            }


        precio = result.precio_venta
        stock = result.stock
        nombre_producto = result.nombre
        # estado_producto = result.estado

        # Validar stock
        if venta.cantidad > stock:

            return {
                "error": "Stock insuficiente"
            }

        total = precio * venta.cantidad

        # Registrar venta
        query_venta = text("""

            INSERT INTO ventas
            (
                id_producto,
                cantidad,
                precio_unitario,
                total,
                id_usuario
            )

            VALUES
            (
                :id_producto,
                :cantidad,
                :precio_unitario,
                :total,
                :id_usuario
            )

        """)

        connection.execute(
            query_venta,
            {
                "id_producto": venta.id_producto,
                "cantidad": venta.cantidad,
                "precio_unitario": precio,
                "total": total,
                "id_usuario": venta.id_usuario
            }
        )

        # Descontar stock
        query_stock = text("""

            UPDATE productos

            SET stock = stock - :cantidad

            WHERE id_producto = :id_producto

        """)

        connection.execute(
            query_stock,
            {
                "cantidad": venta.cantidad,
                "id_producto": venta.id_producto
            }
        )

        connection.commit()

        return {
            "mensaje": "Venta registrada correctamente",
            "producto": nombre_producto,
            "cantidad": venta.cantidad,
            "total": float(total)
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()




@router.get("/ventas")
def obtener_ventas():

    connection = engine.connect()

    query = text("""

        SELECT
            v.id_venta,
            p.nombre,
            v.cantidad,
            v.precio_unitario,
            v.total,
            v.fecha,
            v.estado,
            u.nombre AS usuario_nombre

        FROM ventas v

        INNER JOIN productos p
            ON v.id_producto = p.id_producto

        LEFT JOIN usuarios u
            ON v.id_usuario = u.id_usuario

        ORDER BY v.id_venta DESC

    """)

    result = connection.execute(query)

    ventas = []

    for row in result:

        ventas.append({
            "id_venta": row.id_venta,
            "producto": row.nombre,
            "cantidad": row.cantidad,
            "precio_unitario": float(row.precio_unitario),
            "total": float(row.total),
            "fecha": str(row.fecha),
            "estado": row.estado,
            "usuario": row.usuario_nombre
        })

    connection.close()

    return ventas


@router.get("/ventas/ultimas")
def obtener_ultimas_ventas():

    connection = engine.connect()

    query = text("""

        SELECT TOP 5
            v.id_venta,
            p.nombre,
            v.cantidad,
            v.total,
            v.fecha,
            v.estado,
            u.nombre AS usuario_nombre

        FROM ventas v

        INNER JOIN productos p
            ON v.id_producto = p.id_producto
        
        LEFT JOIN usuarios u
            ON v.id_usuario = u.id_usuario
                 
        WHERE v.estado = 'ACTIVA'

        ORDER BY v.id_venta DESC

    """)

    result = connection.execute(query)

    ventas = []

    for row in result:

        ventas.append({
            "id_venta": row.id_venta,
            "producto": row.nombre,
            "cantidad": row.cantidad,
            "total": float(row.total),
            "fecha": str(row.fecha),
            "estado": row.estado,
            "usuario": row.usuario_nombre
        })

    connection.close()

    return ventas


@router.put("/ventas/anular/{id}")
def anular_venta(id: int):

    connection = None

    try:

        connection = engine.connect()

        venta = connection.execute(
            text("""
                SELECT
                    id_producto,
                    cantidad,
                    estado
                FROM ventas
                WHERE id_venta = :id
            """),
            {"id": id}
        ).fetchone()

        if not venta:

            return {
                "error": "Venta no encontrada"
            }

        if venta.estado == "ANULADA":

            return {
                "error": "La venta ya está anulada"
            }

        connection.execute(
            text("""
                UPDATE productos
                SET stock = stock + :cantidad
                WHERE id_producto = :id_producto
            """),
            {
                "cantidad": venta.cantidad,
                "id_producto": venta.id_producto
            }
        )

        connection.execute(
            text("""
                UPDATE ventas
                SET estado = 'ANULADA'
                WHERE id_venta = :id
            """),
            {
                "id": id
            }
        )

        connection.commit()

        return {
            "mensaje": "Venta anulada correctamente"
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()