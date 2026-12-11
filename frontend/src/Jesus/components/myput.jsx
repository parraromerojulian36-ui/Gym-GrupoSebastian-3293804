import { useEffect, useState } from 'react';

export function DetalleProducto({ id = '' }) {
  const [ejercicioId, setEjercicioId] = useState(id);
  const [formData, setFormData] = useState({
    nombre_ejercicio: '',
    grupo_muscular: '',
    tipo_ejercicio: '',
    descripcion_tecnica: ''
  });

  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [respuesta, setRespuesta] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!ejercicioId) return;

    const obtenerEjercicio = async () => {
      setCargando(true);
      setError(null);
      setRespuesta(null);

      try {
        const res = await fetch(`http://127.0.0.1:8000/api/ejercicios/${ejercicioId}/`);
        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }
        const datos = await res.json();
        setFormData({
          nombre_ejercicio: datos.nombre_ejercicio || '',
          grupo_muscular: datos.grupo_muscular || '',
          tipo_ejercicio: datos.tipo_ejercicio || '',
          descripcion_tecnica: datos.descripcion_tecnica || ''
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerEjercicio();
  }, [ejercicioId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setError(null);
    setRespuesta(null);

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/ejercicios/${ejercicioId}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error(`Error HTTP: ${res.status}`);
      }

      const data = await res.json();
      setRespuesta(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div>
      <h2>Editar Ejercicio</h2>

      <div>
        <label>ID del ejercicio a editar:</label>
        <input
          type="number"
          min="1"
          value={ejercicioId}
          onChange={(e) => setEjercicioId(e.target.value)}
        />
      </div>

      {cargando ? (
        <p>Cargando datos del ejercicio #{ejercicioId}...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Nombre del ejercicio:</label>
            <input
              type="text"
              name="nombre_ejercicio"
              value={formData.nombre_ejercicio}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Grupo muscular:</label>
            <input
              type="text"
              name="grupo_muscular"
              value={formData.grupo_muscular}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Tipo de ejercicio:</label>
            <input
              type="text"
              name="tipo_ejercicio"
              value={formData.tipo_ejercicio}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Descripción técnica:</label>
            <textarea
              name="descripcion_tecnica"
              value={formData.descripcion_tecnica}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <button type="submit" disabled={guardando}>
            {guardando ? 'Guardando...' : 'Guardar Cambios (PUT)'}
          </button>
        </form>
      )}

      {error && <p>Hubo un error: {error}</p>}

      {respuesta && (
        <div>
          <h4>¡Ejercicio actualizado con éxito!</h4>
          <pre>{JSON.stringify(respuesta, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}