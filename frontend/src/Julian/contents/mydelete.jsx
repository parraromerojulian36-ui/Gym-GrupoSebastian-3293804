import { useState } from 'react';
import { EQUIPOS_URL } from '../api';

export function EliminarEquipo({ onDeleted }) {
  const [equipoId, setEquipoId] = useState('1');
  const [eliminando, setEliminando] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);

  const manejarEliminacion = async () => {
    if (!equipoId) return;

    setEliminando(true);
    setError(null);
    setMensaje(null);

    try {
      const respuesta = await fetch(`${EQUIPOS_URL}${equipoId}/`, {
        method: 'DELETE',
      });

      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      setMensaje(`Equipo #${equipoId} eliminado correctamente.`);
      if (onDeleted) onDeleted();
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminando(false);
    }
  };

  return (
    <section className="eliminar-equipo">
      <h2>Eliminar Equipo</h2>

      <div className="fila-eliminar">
        <label htmlFor="delete-id">ID del equipo a eliminar</label>
        <input
          id="delete-id"
          type="number"
          min="1"
          value={equipoId}
          onChange={(e) => setEquipoId(e.target.value)}
        />
        <button type="button" className="btn-peligro" onClick={manejarEliminacion} disabled={eliminando}>
          {eliminando ? 'Eliminando...' : 'Eliminar Equipo'}
        </button>
      </div>

      {error && <p className="mensaje-error">Hubo un error: {error}</p>}
      {mensaje && <p className="mensaje-exito">{mensaje}</p>}
    </section>
  );
}
