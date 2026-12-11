import React, { useState } from 'react';

export default function CrearProducto() {
  const [formData, setFormData] = useState({
    nombre_ejercicio: '',
    grupo_muscular: '',
    tipo_ejercicio: '',
    descripcion_tecnica: ''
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

    try {
      const response = await fetch('http://127.0.0.1:8000/api/ejercicios/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      setRespuesta(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div>
      <h2>Crear Nuevo Ejercicio</h2>
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre del ejercicio:</label>
          <input
            type="text"
            name="nombre_ejercicio"
            value={formData.nombre_ejercicio}
            onChange={handleChange}
            placeholder="Ej. Abdominales"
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
            placeholder="Ej. Abdomen"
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
            placeholder="Ej. Contracción"
            required
          />
        </div>

        <div>
          <label>Descripción técnica:</label>
          <textarea
            name="descripcion_tecnica"
            value={formData.descripcion_tecnica}
            onChange={handleChange}
            placeholder="Descripción del ejercicio..."
            required
            rows="3"
          />
        </div>

        <button type="submit" disabled={cargando}>
          {cargando ? 'Enviando...' : 'Enviar Ejercicio (POST)'}
        </button>
      </form>

      {error && (
        <div>
          <strong>Error:</strong> {error}
        </div>
      )}

      {respuesta && (
        <div>
          <h4>¡Ejercicio creado con éxito!</h4>
          <pre>
            {JSON.stringify(respuesta, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
} 