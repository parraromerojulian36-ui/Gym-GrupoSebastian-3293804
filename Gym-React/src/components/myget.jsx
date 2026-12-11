import { useEffect, useState } from 'react';

export function Listaequipos() {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerEquipos = async () => {
      try {
        const respuesta = await fetch('http://127.0.0.1:8000/equipos/api/equipos/');

        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        setEquipos(Array.isArray(datos) ? datos : datos.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerEquipos();
  }, []);

  if (cargando) return <p>Cargando equipos...</p>;
  if (error) return <p>Hubo un error: {error}</p>;

  return (
    <section className="tarjeta-crud">
      <h1>Equipos Existentes</h1>

      <ul className="lista-equipos">
        {equipos.map((equipo) => (
          <li key={equipo.id_equipo} className="item-equipo">
            <p><strong>ID Equipo:</strong> {equipo.id_equipo}</p>
            <p><strong>Marca:</strong> {equipo.marca}</p>
            <p><strong>Categoría:</strong> {equipo.categoria}</p>
            <p><strong>Número de serie:</strong> {equipo.numero_serie}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}