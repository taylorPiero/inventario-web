from fastapi import APIRouter
from sqlalchemy import text

from database import engine

router = APIRouter()


@router.get("/reportes/resumen")
def reporte_resumen(fecha_inicio: str, fecha_fin: str):

    connection = engine.connect()

    ventas_total = connection.execute(
        text("""
            SELECT ISNULL(SUM(total), 0)
            FROM ventas
            WHERE estado = 'ACTIVA'
            AND CAST(fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).scalar()

    compras_total = connection.execute(
        text("""
            SELECT ISNULL(SUM(total), 0)
            FROM compras
            WHERE estado = 'ACTIVA'
            AND CAST(fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).scalar()

    productos_vendidos = connection.execute(
        text("""
            SELECT ISNULL(SUM(cantidad), 0)
            FROM ventas
            WHERE estado = 'ACTIVA'
            AND CAST(fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).scalar()

    productos_comprados = connection.execute(
        text("""
            SELECT ISNULL(SUM(cantidad), 0)
            FROM compras
            WHERE estado = 'ACTIVA'
            AND CAST(fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).scalar()

    producto_mas_vendido = connection.execute(
        text("""
            SELECT TOP 1
                p.nombre
            FROM ventas v
            INNER JOIN productos p
                ON v.id_producto = p.id_producto
            WHERE v.estado = 'ACTIVA'
            AND CAST(v.fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
            GROUP BY p.nombre
            ORDER BY SUM(v.cantidad) DESC
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).scalar()

    producto_mas_comprado = connection.execute(
        text("""
            SELECT TOP 1
                p.nombre
            FROM compras c
            INNER JOIN productos p
                ON c.id_producto = p.id_producto
            WHERE c.estado = 'ACTIVA'
            AND CAST(c.fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
            GROUP BY p.nombre
            ORDER BY SUM(c.cantidad) DESC
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).scalar()

    ventas_detalle_result = connection.execute(
        text("""
            SELECT
                p.nombre AS producto,
                SUM(v.cantidad) AS cantidad,
                AVG(v.precio_unitario) AS precio_unitario,
                SUM(v.total) AS total
            FROM ventas v
            INNER JOIN productos p
                ON v.id_producto = p.id_producto
            WHERE v.estado = 'ACTIVA'
            AND CAST(v.fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
            GROUP BY p.nombre
            ORDER BY total DESC
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).fetchall()

    compras_detalle_result = connection.execute(
        text("""
            SELECT
                p.nombre AS producto,
                pr.nombre AS proveedor,
                SUM(c.cantidad) AS cantidad,
                AVG(c.costo_unitario) AS costo_unitario,
                SUM(c.total) AS total
            FROM compras c
            INNER JOIN productos p
                ON c.id_producto = p.id_producto
            INNER JOIN proveedores pr
                ON c.id_proveedor = pr.id_proveedor
            WHERE c.estado = 'ACTIVA'
            AND CAST(c.fecha AS DATE) BETWEEN :fecha_inicio AND :fecha_fin
            GROUP BY p.nombre, pr.nombre
            ORDER BY total DESC
        """),
        {
            "fecha_inicio": fecha_inicio,
            "fecha_fin": fecha_fin
        }
    ).fetchall()

    ventas_detalle = []

    for row in ventas_detalle_result:
        ventas_detalle.append({
            "producto": row.producto,
            "cantidad": row.cantidad,
            "precio_unitario": float(row.precio_unitario),
            "total": float(row.total)
        })

    compras_detalle = []

    for row in compras_detalle_result:
        compras_detalle.append({
            "producto": row.producto,
            "proveedor": row.proveedor,
            "cantidad": row.cantidad,
            "costo_unitario": float(row.costo_unitario),
            "total": float(row.total)
        })

    ganancia = float(ventas_total) - float(compras_total)

    connection.close()

    return {
        "ventas": float(ventas_total),
        "compras": float(compras_total),
        "ganancia": ganancia,

        "productos_vendidos": int(productos_vendidos),
        "productos_comprados": int(productos_comprados),
        # "movimientos": int(productos_vendidos) + int(productos_comprados),

        "producto_mas_vendido": producto_mas_vendido or "Sin ventas",
        "producto_mas_comprado": producto_mas_comprado or "Sin compras",

        "detalle_ventas": ventas_detalle,
        "detalle_compras": compras_detalle
    }