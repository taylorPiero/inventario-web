function Buscador({ busqueda, setBusqueda }) {

  return (

    <input
      type="text"
      placeholder="Buscar producto..."
      value={busqueda}
      onChange={(e) => setBusqueda(e.target.value)}
      className="border p-3 rounded-lg mb-4 w-full"
    />

  );

}

export default Buscador;