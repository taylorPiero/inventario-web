from fastapi import APIRouter
from sqlalchemy import text

from database import engine

router = APIRouter()


@router.get("/dashboard")
def obtener_dashboard():

    connection = engine.connect()

    total_productos = connection.execute(
        text("""
            SELECT COUNT(*)
            FROM productos
            WHERE estado = 'ACTIVO'
        """)
    ).scalar()

    total_categorias = connection.execute(
        text("""
            SELECT COUNT(*)
            FROM categorias
            WHERE estado = 'ACTIVO'
        """)
    ).scalar()

    total_ventas = connection.execute(
        text("""
            SELECT COUNT(*)
            FROM ventas
            WHERE estado = 'ACTIVA'
        """)
    ).scalar()

    ingresos = connection.execute(
        text("""
            SELECT ISNULL(SUM(total), 0)
            FROM ventas
            WHERE estado = 'ACTIVA'
        """)
    ).scalar()

    valor_inventario = connection.execute(
        text("""
            SELECT ISNULL(SUM(precio_compra * stock), 0)
            FROM productos
            WHERE estado = 'ACTIVO'
        """)
    ).scalar()

    connection.close()

    return {
        "productos": total_productos,
        "categorias": total_categorias,
        "ventas": total_ventas,
        "ingresos": float(ingresos),
        "valor_inventario": float(valor_inventario)
    }


@router.get("/dashboard/ventas-periodo/{dias}")
def ventas_periodo(dias: int):

    connection = engine.connect()

    query = text("""
        SELECT
            CAST(fecha AS DATE) AS fecha,
            SUM(total) AS ingresos

        FROM ventas

        WHERE estado = 'ACTIVA'
        AND fecha >= DATEADD(DAY, -:dias, GETDATE())

        GROUP BY CAST(fecha AS DATE)

        ORDER BY fecha
    """)

    result = connection.execute(
        query,
        {"dias": dias}
    )

    ventas = []

    for row in result:

        ventas.append({
            "fecha": str(row.fecha),
            "ingresos": float(row.ingresos)
        })

    connection.close()

    return ventas


@router.get("/dashboard/productos-mas-vendidos")
def productos_mas_vendidos():

    connection = engine.connect()

    query = text("""
        SELECT TOP 10
            p.nombre AS producto,
            SUM(v.cantidad) AS cantidad,
            MAX(v.fecha) AS ultima_fecha
        FROM ventas v
        INNER JOIN productos p
            ON v.id_producto = p.id_producto
        WHERE v.estado = 'ACTIVA'
        GROUP BY p.nombre
        ORDER BY cantidad DESC
    """)

    result = connection.execute(query)

    productos = []

    for row in result:
        productos.append({
            "producto": row.producto,
            "cantidad": row.cantidad,
            "ultima_fecha": str(row.ultima_fecha)
        })

    connection.close()

    return productos

@router.get("/dashboard/categorias-mas-vendidas")
def categorias_mas_vendidas():

    connection = engine.connect()

    query = text("""
        SELECT 
            c.nombre AS categoria,
            SUM(v.cantidad) AS cantidad
        FROM ventas v
        INNER JOIN productos p
            ON v.id_producto = p.id_producto
        INNER JOIN categorias c
            ON p.id_categoria = c.id_categoria
        WHERE v.estado = 'ACTIVA'
        GROUP BY c.nombre
        ORDER BY cantidad DESC
    """)

    result = connection.execute(query)

    categorias = []

    for row in result:
        categorias.append({
            "categoria": row.categoria,
            "cantidad": row.cantidad
        })

    connection.close()

    return categorias
    

@router.get("/dashboard/ventas-compras-periodo/{dias}")
def ventas_compras_periodo(dias: int):

    connection = engine.connect()

    query = text("""
        WITH fechas AS (
            SELECT
                CAST(fecha AS DATE) AS fecha
            FROM ventas
            WHERE estado = 'ACTIVA'
            AND fecha >= DATEADD(DAY, -:dias, GETDATE())

            UNION

            SELECT
                CAST(fecha AS DATE) AS fecha
            FROM compras
            WHERE estado = 'ACTIVA'
            AND fecha >= DATEADD(DAY, -:dias, GETDATE())
        )

        SELECT
            f.fecha,

            ISNULL((
                SELECT SUM(v.total)
                FROM ventas v
                WHERE v.estado = 'ACTIVA'
                AND CAST(v.fecha AS DATE) = f.fecha
            ), 0) AS ventas,

            ISNULL((
                SELECT SUM(c.total)
                FROM compras c
                WHERE c.estado = 'ACTIVA'
                AND CAST(c.fecha AS DATE) = f.fecha
            ), 0) AS compras

        FROM fechas f

        ORDER BY f.fecha
    """)

    result = connection.execute(
        query,
        {
            "dias": dias
        }
    )

    datos = []

    for row in result:
        datos.append({
            "fecha": str(row.fecha),
            "ventas": float(row.ventas),
            "compras": float(row.compras)
        })

    connection.close()

    return datos


@router.get("/dashboard/productos-agotados")
def productos_agotados():

    connection = engine.connect()

    query = text("""
        SELECT
            id_producto,
            nombre,
            stock
        FROM productos
        WHERE stock = 0
        AND estado = 'ACTIVO'
        ORDER BY nombre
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