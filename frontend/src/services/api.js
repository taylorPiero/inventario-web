/*const URL = "http://127.0.0.1:8000/productos";*/
const API_URL = "http://127.0.0.1:8000";

export const obtenerProductosAPI = async () => {

  const response = await fetch(`${API_URL}/productos`);
  return await response.json();

};


export const crearProductoAPI = async (producto) => {

  await fetch(`${API_URL}/productos`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(producto)

  });

};


export const actualizarProductoAPI = async (id, producto) => {

  await fetch(`${API_URL}/productos/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(producto)

  });

};


export const eliminarProductoAPI = async (id) => {

  await fetch(`${API_URL}/productos/${id}`, {
    method: "DELETE"
  });

};

export const reactivarProductoAPI = async (id) => {
  const response = await fetch(`${API_URL}/productos/reactivar/${id}`, {
    method: "PUT"
  });

  return await response.json();
};


/* Para Categorias*/

export const obtenerCategoriasAPI = async () => {

  const response = await fetch(`${API_URL}/categorias`);
  return await response.json();

};


export const crearCategoriaAPI = async (categoria) => {

  await fetch(`${API_URL}/categorias`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(categoria)

  });

};


export const actualizarCategoriaAPI = async (id, categoria) => {

  await fetch(`${API_URL}/categorias/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(categoria)

  });

};


export const eliminarCategoriaAPI = async (id) => {

  await fetch(`${API_URL}/categorias/${id}`, {
    method: "DELETE"
  });

};



/* Para Ventas */


export const obtenerVentasAPI = async () => {

  const response = await fetch(`${API_URL}/ventas`);

  return await response.json();

};


export const crearVentaAPI = async (venta) => {

  const response = await fetch(`${API_URL}/ventas`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(venta)

  });

  return await response.json();

};



export const anularVentaAPI = async (id) => {
  const response = await fetch(`${API_URL}/ventas/anular/${id}`, {
    method: "PUT"
  });

  return await response.json();
};



export const obtenerDashboardAPI = async () => {

  const response = await fetch(`${API_URL}/dashboard`);

  return await response.json();

};

export const obtenerUltimasVentasAPI = async () => {

  const response = await fetch(
    `${API_URL}/ventas/ultimas`
  );

  return await response.json();

};


export const obtenerStockBajoAPI = async () => {

  const response = await fetch(
    `${API_URL}/productos/stock-bajo`
  );

  return await response.json();

};


/* Proveedores */

export const obtenerProveedoresAPI = async () => {
  const response = await fetch(`${API_URL}/proveedores`);
  return await response.json();
};

export const crearProveedorAPI = async (proveedor) => {
  await fetch(`${API_URL}/proveedores`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(proveedor)
  });
};

export const actualizarProveedorAPI = async (id, proveedor) => {
  await fetch(`${API_URL}/proveedores/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(proveedor)
  });
};

export const eliminarProveedorAPI = async (id) => {
  await fetch(`${API_URL}/proveedores/${id}`, {
    method: "DELETE"
  });
};


export const reactivarProveedorAPI = async (id) => {
  const response = await fetch(
    `${API_URL}/proveedores/reactivar/${id}`,
    {
      method: "PUT"
    }
  );

  return await response.json();
};



/* Compras */

export const obtenerComprasAPI = async () => {
  const response = await fetch(`${API_URL}/compras`);
  return await response.json();
};

export const crearCompraAPI = async (compra) => {
  const response = await fetch(`${API_URL}/compras`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(compra)
  });

  return await response.json();
};


export const anularCompraAPI = async (id) => {
  const response = await fetch(`${API_URL}/compras/anular/${id}`, {
    method: "PUT"
  });

  return await response.json();
};


/* Reportes */

export const obtenerReporteResumenAPI = async (fechaInicio, fechaFin) => {
  const response = await fetch(
    `${API_URL}/reportes/resumen?fecha_inicio=${fechaInicio}&fecha_fin=${fechaFin}`
  );

  return await response.json();
};

export const buscarProveedorAPI = async (nombre) => {
  const response = await fetch(
    `${API_URL}/proveedores/buscar/${encodeURIComponent(nombre)}`
  );

  return await response.json();
};


/* Dashboards Graficos por Periodo */

export const obtenerVentasPeriodoAPI = async (dias) => {
  const response = await fetch(
    `${API_URL}/dashboard/ventas-periodo/${dias}`
  );

  return await response.json();
};

export const obtenerProductosMasVendidosAPI = async () => {
  const response = await fetch(
    `${API_URL}/dashboard/productos-mas-vendidos`
  );

  return await response.json();
};

export const obtenerCategoriasMasVendidasAPI = async () => {
  const response = await fetch(
    `${API_URL}/dashboard/categorias-mas-vendidas`
  );

  return await response.json();
};

export const obtenerVentasComprasPeriodoAPI = async (dias) => {
  const response = await fetch(
    `${API_URL}/dashboard/ventas-compras-periodo/${dias}`
  );

  return await response.json();
};

export const obtenerUltimasComprasAPI = async () => {
  const response = await fetch(`${API_URL}/compras/ultimas`);
  return await response.json();
};

export const obtenerProductosAgotadosAPI = async () => {
  const response = await fetch(
    `${API_URL}/dashboard/productos-agotados`
  );

  return await response.json();
};


/* Login */
export const loginAPI = async (datos) => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datos)
  });

  return await response.json();
};

/* Usuarios */
export const crearUsuarioAPI = async (usuario) => {
  const response = await fetch(`${API_URL}/usuarios`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(usuario)
  });

  return await response.json();
};

export const desactivarUsuarioAPI = async (id) => {
  const response = await fetch(`${API_URL}/usuarios/desactivar/${id}`, {
    method: "PUT"
  });

  return await response.json();
};

export const reactivarUsuarioAPI = async (id) => {
  const response = await fetch(`${API_URL}/usuarios/reactivar/${id}`, {
    method: "PUT"
  });

  return await response.json();
};