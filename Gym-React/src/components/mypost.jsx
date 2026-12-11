import { useState } from 'react';

export default function CrearEquipo() {
  const [formData, setFormData] = useState({
    marca: '',
    categoria: '',
    numero_serie: '',
  });

  const [respuesta, setRespuesta] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);
    setRespuesta(null);

    const payload = {
      marca: formData.marca.trim(),
      categoria: formData.categoria.trim(),
      numero_serie: formData.numero_serie.trim(),
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/equipos/api/equipos/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data));
      }

      setRespuesta(data);
      setFormData({ marca: '', categoria: '', numero_serie: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="tarjeta-crud">
      <h1>Crear Equipo</h1>

      <form onSubmit={handleSubmit}>
        <div className="campo-form">
          <label htmlFor="marca">Marca: </label>
          <input
            id="marca"
            type="text"
            name="marca"
            value={formData.marca}
            onChange={handleChange}
            placeholder="Ej. Dell"
            required
          />
        </div>

        <div className="campo-form">
          <label htmlFor="categoria">Categoría: </label>
          <input
            id="categoria"
            type="text"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            placeholder="Ej. Pierna"
            required
          />
        </div>

        <div className="campo-form">
          <label htmlFor="numero_serie">Número de serie: </label>
          <input
            id="numero_serie"
            type="text"
            name="numero_serie"
            value={formData.numero_serie}
            onChange={handleChange}
            placeholder="Ej. 1234"
            required
          />
        </div>

        <br />
        <button type="submit" className="btn-primario" disabled={cargando}>
          {cargando ? 'Enviando...' : 'Crear Equipo'}
        </button>
      </form>

      {error && (
        <div className="alerta-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {respuesta && (
        <div className="alerta-ok">
          <h4>¡Equipo creado con éxito!</h4>
          <pre>{JSON.stringify(respuesta, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}
