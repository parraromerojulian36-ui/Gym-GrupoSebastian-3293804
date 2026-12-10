function Inicio({ onVerEquipos }) {
  return (
    <section className="pagina">
      <div className="inicio-hero">
        <h1>Inicio</h1>
        <p>Desde aquí puedes revisar el inventario de equipos del gimnasio.</p>
        <button type="button" className="btn-ver-equipos" onClick={onVerEquipos}>
          Verificar equipos
        </button>
      </div>

      <div className="inicio-tarjetas">
        <div className="tarjeta-info">
          <h3>Inventario</h3>
          <p>Consulta, agrega y actualiza los equipos registrados.</p>
        </div>
        <div className="tarjeta-info">
          <h3>Imágenes</h3>
          <p>Sube una foto para cada equipo desde la tabla.</p>
        </div>
        <div className="tarjeta-info">
          <h3>Estado</h3>
          <p>Revisa el estado y la ubicación de cada máquina.</p>
        </div>
      </div>
    </section>
  )
}

export default Inicio
