import { useState } from 'react';

export default function EliminarEquipo({ id = 1 }) {
  const [equipoId, setequipoId] = useState(id);
  const [eliminando, setEliminando] = useState(false);
  const [eliminadoOk, setEliminadoOk] = useState(false);
  const [error, setError] = useState(null);

  const manejarEliminacion = async () => {
    if (!equipoId) return;

    setEliminando(true);
    setError(null);
    setEliminadoOk(false);

    try {
      const respuesta = await fetch(
        `http://127.0.0.1:8000/equipos/api/equipos/${equipoId}/`,
        {
          method: 'DELETE',
        }
      );

      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      setEliminadoOk(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminando(false);
    }
  };

  return (
    <section className="tarjeta-crud">
      <h1>Eliminar Equipo</h1>

      <div className="campo-form">
        <label htmlFor="id-equipo-eliminar">ID Equipo a eliminar:</label>
        <input
          id="id-equipo-eliminar"
          type="number"
          min="1"
          value={equipoId}
          onChange={(e) => setequipoId(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="btn-peligro"
        onClick={manejarEliminacion}
        disabled={eliminando}
      >
        {eliminando ? 'Eliminando...' : 'Eliminar Equipo'}
      </button>

      {error && (
        <p className="alerta-error">
          Hubo un error o el equipo no existe: {error}
        </p>
      )}

      {eliminadoOk && (
        <p className="alerta-ok">
          <strong>¡Equipo #{equipoId} eliminado con éxito!</strong>
        </p>
      )}
    </section>
  );
}
