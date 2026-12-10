import { useState } from 'react';

export function EliminarProducto({ id = ''}) {
  const [productoId, setProductoId] = useState(id);
  const [eliminando, setEliminando] = useState(false);
  const [respuestaApi, setRespuestaApi] = useState(null);
  const [error, setError] = useState(null);

  const manejarEliminacion = async () => {
    if (!productoId) return;

    setEliminando(true);
    setError(null);
    setRespuestaApi(null);

    try {
      const respuesta = await fetch(`http://127.0.0.1:8000/api/ejercicios/${productoId}/`, {
        method: 'DELETE',
      });

      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      const datos = respuesta.status === 204 ? { id_ejercicio: productoId } : await respuesta.json();
      console.log('Ejercicio eliminado:', datos);
      setRespuestaApi(datos);

    } catch (err) {
      setError(err.message);
    } finally {
      setEliminando(false);
    }
  };

  return (
    <div>
      <h2>Eliminar Ejercicio</h2>

      <label>
        ID del ejercicio a eliminar:{' '}
        <input
          type="number"
          min="1"
          value={productoId}
          onChange={(e) => setProductoId(e.target.value)}
        />
      </label>

      <button onClick={manejarEliminacion} disabled={eliminando}>
        {eliminando ? 'Eliminando...' : 'Eliminar Ejercicio'}
      </button>

      {error && <p>Hubo un error: {error}</p>}

      {respuestaApi && (
        <div>
          <p><strong>¡Ejercicio eliminado con éxito!</strong></p>
          <p>ID: {respuestaApi.id_ejercicio}</p>
        </div>
      )}
    </div>
  );
}