import { useState } from 'react'
import { ListaEquipos } from './myget'
import CrearEquipo from './mypost'
import { DetalleActualizarEquipo } from './myput'
import { EliminarEquipo } from './mydelete'

function Equipos() {
  const [refresh, setRefresh] = useState(0)
  const recargar = () => setRefresh((n) => n + 1)

  return (
    <section className="pagina">
      <ListaEquipos refresh={refresh} />
      <CrearEquipo onCreated={recargar} />
      <DetalleActualizarEquipo onUpdated={recargar} />
      <EliminarEquipo onDeleted={recargar} />
    </section>
  )
}

export default Equipos
