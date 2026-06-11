from fastapi import APIRouter
from sqlalchemy import text

from database import engine
from models.compra import Compra


router = APIRouter()


@router.post("/compras")
def registrar_compra(compra: Compra):

    connection = None

    try:

        connection = engine.connect()

        if compra.cantidad <= 0:
            return {"error": "La cantidad debe ser mayor a cero"}

        if compra.costo_unitario <= 0:
            return {"error": "El costo unitario debe ser mayor a cero"}

        id_proveedor = compra.id_proveedor
        id_producto = compra.id_producto

        if compra.nuevo_proveedor:

            proveedor_existente = connection.execute(
                text("""
                    SELECT id_proveedor
                    FROM proveedores
                    WHERE LOWER(nombre) = LOWER(:nombre)
                """),
                {
                    "nombre": compra.nuevo_proveedor
                }
            ).fetchone()

            if proveedor_existente:

                id_proveedor = proveedor_existente.id_proveedor

            else:

                result = connection.execute(
                    text("""
                        INSERT INTO proveedores
                        (
                            nombre,
                            telefono,
                            correo,
                            direccion
                        )
                        OUTPUT INSERTED.id_proveedor
                        VALUES
                        (
                            :nombre,
                            :telefono,
                            :correo,
                            :direccion
                        )
                    """),
                    {
                        "nombre": compra.nuevo_proveedor,
                        "telefono": compra.nuevo_proveedor_telefono,
                        "correo": compra.nuevo_proveedor_correo,
                        "direccion": compra.nuevo_proveedor_direccion
                    }
                ).fetchone()

                id_proveedor = result.id_proveedor

        if not id_proveedor:
            return {"error": "Debe seleccionar o registrar un proveedor"}

        if compra.nueva_categoria:

            categoria_existente = connection.execute(
                text("""
                    SELECT id_categoria
                    FROM categorias
                    WHERE LOWER(nombre) = LOWER(:nombre)
                """),
                {
                    "nombre": compra.nueva_categoria
                }
            ).fetchone()

            if categoria_existente:

                id_categoria = categoria_existente.id_categoria

            else:

                result = connection.execute(
                    text("""
                        INSERT INTO categorias (nombre)
                        OUTPUT INSERTED.id_categoria
                        VALUES (:nombre)
                    """),
                    {
                        "nombre": compra.nueva_categoria
                    }
                ).fetchone()

                id_categoria = result.id_categoria

        else:

            id_categoria = compra.id_categoria

        if compra.nuevo_producto:

            if not compra.precio_venta:
                return {"error": "Debe ingresar el precio de venta"}

            if compra.precio_venta < compra.costo_unitario:
                return {"error": "El precio de venta no puede ser menor al costo unitario"}

            if not id_categoria:
                return {"error": "Debe seleccionar o registrar una categoría"}

            

            producto_existente = connection.execute(
                text("""
                    SELECT id_producto
                    FROM productos
                    WHERE codigo = :codigo
                """),
                {
                    "codigo": compra.nuevo_codigo
                }
            ).fetchone()

            if producto_existente:
                return {
                    "error": "Ya existe un producto con ese código"
                }
            
            result = connection.execute(
                text("""
                    INSERT INTO productos
                    (
                        nombre,
                        codigo,
                        marca,
                        precio_compra,
                        precio_venta,
                        stock,
                        id_categoria
                    )
                    OUTPUT INSERTED.id_producto
                    VALUES
                    (
                        :nombre,
                        :codigo,
                        :marca,
                        :precio_compra,
                        :precio_venta,
                        0,
                        :id_categoria
                    )
                """),
                {
                    "nombre": compra.nuevo_producto,
                    "codigo": compra.nuevo_codigo,
                    "marca": compra.nueva_marca,
                    "precio_compra": compra.costo_unitario,
                    "precio_venta": compra.precio_venta,
                    "id_categoria": id_categoria
                }
            ).fetchone()

            id_producto = result.id_producto

        if not id_producto:
            return {"error": "Debe seleccionar o registrar un producto"}

        total = compra.cantidad * compra.costo_unitario

        query_compra = text("""
            INSERT INTO compras
            (
                id_proveedor,
                id_producto,
                cantidad,
                costo_unitario,
                total,
                id_usuario
            )
            VALUES
            (
                :id_proveedor,
                :id_producto,
                :cantidad,
                :costo_unitario,
                :total,
                :id_usuario
            )
        """)

        connection.execute(query_compra, {
            "id_proveedor": id_proveedor,
            "id_producto": id_producto,
            "cantidad": compra.cantidad,
            "costo_unitario": compra.costo_unitario,
            "total": total,
            "id_usuario": compra.id_usuario
        })

        connection.execute(
            text("""
                UPDATE productos
                SET
                    stock = stock + :cantidad,
                    precio_compra = :costo_unitario
                WHERE id_producto = :id_producto
            """),
            {
                "cantidad": compra.cantidad,
                "id_producto": id_producto,
                "costo_unitario": compra.costo_unitario
            }
        )

        connection.commit()

        return {
            "mensaje": "Compra registrada correctamente",
            "total": total
        }

    except Exception as e:

        return {
            "error": str(e)
        }

    finally:

        if connection:
            connection.close()



@router.get("/compras")
def obtener_compras():

    connection = engine.connect()

    query = text("""
        SELECT
            c.id_compra,
            pr.nombre AS proveedor,
            p.nombre AS producto,
            c.cantidad,
            c.costo_unitario,
            c.total,
            c.fecha,
            c.estado,
            u.nombre AS usuario_nombre
        FROM compras c
        INNER JOIN proveedores pr
            ON c.id_proveedor = pr.id_proveedor
        INNER JOIN productos p
            ON c.id_producto = p.id_producto
        LEFT JOIN usuarios u
            ON c.id_usuario = u.id_usuario
        ORDER BY c.id_compra DESC
    """)

    result = connection.execute(query)

    compras = []

    for row in result:

        compras.append({
            "id_compra": row.id_compra,
            "proveedor": row.proveedor,
            "producto": row.producto,
            "cantidad": row.cantidad,
            "costo_unitario": float(row.costo_unitario),
            "total": float(row.total),
            "fecha": str(row.fecha),
            "estado": row.estado,
            "usuario": row.usuario_nombre
        })

    connection.close()

    return compras

@router.put("/compras/anular/{id}")
def anular_compra(id: int):

    connection = None

    try:

        connection = engine.connect()

        compra = connection.execute(
            text("""
                SELECT
                    id_producto,
                    cantidad,
                    estado
                FROM compras
                WHERE id_compra = :id
            """),
            {"id": id}
        ).fetchone()

        if not compra:
            return {"error": "Compra no encontrada"}

        if compra.estado == "ANULADA":
            return {"error": "La compra ya está anulada"}

        producto = connection.execute(
            text("""
                SELECT
                    stock
                FROM productos
                WHERE id_producto = :id_producto
            """),
            {
                "id_producto": compra.id_producto
            }
        ).fetchone()

        if not producto:
            return {"error": "Producto no encontrado"}

        if producto.stock < compra.cantidad:
            return {
                "error": "No se puede anular la compra porque el stock actual es menor que la cantidad comprada"
            }

        connection.execute(
            text("""
                UPDATE productos
                SET stock = stock - :cantidad
                WHERE id_producto = :id_producto
            """),
            {
                "cantidad": compra.cantidad,
                "id_producto": compra.id_producto
            }
        )

        connection.execute(
            text("""
                UPDATE compras
                SET estado = 'ANULADA'
                WHERE id_compra = :id
            """),
            {"id": id}
        )

        connection.commit()

        return {"mensaje": "Compra anulada correctamente"}

    except Exception as e:
        return {"error": str(e)}

    finally:
        if connection:
            connection.close()



@router.get("/compras/ultimas")
def obtener_ultimas_compras():

    connection = engine.connect()

    query = text("""
        SELECT TOP 5
            c.id_compra,
            p.nombre AS producto,
            pr.nombre AS proveedor,
            c.cantidad,
            c.total,
            c.fecha,
            u.nombre AS usuario_nombre
        FROM compras c
        INNER JOIN productos p
            ON c.id_producto = p.id_producto
        INNER JOIN proveedores pr
            ON c.id_proveedor = pr.id_proveedor
        LEFT JOIN usuarios u
            ON c.id_usuario = u.id_usuario
        WHERE c.estado = 'ACTIVA'
        ORDER BY c.id_compra DESC
    """)

    result = connection.execute(query)

    compras = []

    for row in result:
        compras.append({
            "id_compra": row.id_compra,
            "producto": row.producto,
            "proveedor": row.proveedor,
            "cantidad": row.cantidad,
            "total": float(row.total),
            "fecha": str(row.fecha),
            "usuario": row.usuario_nombre
        })

    connection.close()

    return compras