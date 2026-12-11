import { useEffect, useState } from 'react';
import { EQUIPOS_URL } from '../api';

export function ListaEquipos({ refresh = 0 }) {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    const obtenerEquipos = async () => {
      setCargando(true);
      setError(null);

      try {
        const respuesta = await fetch(EQUIPOS_URL);

        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        if (activo) setEquipos(datos);
      } catch (err) {
        if (activo) setError(err.message);
      } finally {
        if (activo) setCargando(false);
      }
    };

    obtenerEquipos();

    return () => {
      activo = false;
    };
  }, [refresh]);

  if (cargando) return <p className="estado-lista">Cargando equipos...</p>;
  if (error) return <p className="estado-lista estado-error">Hubo un error: {error}</p>;

  return (
    <section className="lista-equipos">
      <h2>Catálogo de Equipos</h2>

      {equipos.length === 0 ? (
        <p className="lista-vacia">No hay equipos registrados.</p>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla-equipos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Imagen</th>
                <th>Marca</th>
                <th>Categoría</th>
                <th>N° Serie</th>
                <th>Estado</th>
                <th>Ubicación</th>
              </tr>
            </thead>
            <tbody>
              {equipos.map((equipo) => (
                <tr key={equipo.id_equipo}>
                  <td>{equipo.id_equipo}</td>
                  <td>
                    {equipo.imagen ? (
                      <img
                        src={equipo.imagen}
                        alt={`Equipo ${equipo.id_equipo}`}
                        className="miniatura-equipo"
                      />
                    ) : (
                      <span className="sin-imagen">Sin imagen</span>
                    )}
                  </td>
                  <td>{equipo.marca}</td>
                  <td>{equipo.categoria}</td>
                  <td>{equipo.numero_serie}</td>
                  <td>{equipo.estado}</td>
                  <td>{equipo.ubicacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
