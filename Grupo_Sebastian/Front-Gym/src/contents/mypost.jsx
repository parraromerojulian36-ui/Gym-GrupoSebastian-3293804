import { useRef, useState } from 'react';
import { EQUIPOS_URL } from '../api';

const formVacio = {
  marca: '',
  categoria: '',
  numero_serie: '',
  estado: 'operativo',
  ubicacion: '',
};

export default function CrearEquipo({ onCreated }) {
  const [formData, setFormData] = useState(formVacio);
  const [imagen, setImagen] = useState(null);
  const [respuesta, setRespuesta] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const fileRef = useRef(null);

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
      const data = new FormData();
      data.append('marca', formData.marca);
      data.append('categoria', formData.categoria);
      data.append('numero_serie', formData.numero_serie);
      data.append('estado', formData.estado);
      data.append('ubicacion', formData.ubicacion);
      if (imagen) data.append('imagen', imagen);

      const response = await fetch(EQUIPOS_URL, {
        method: 'POST',
        body: data,
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const json = await response.json();
      setRespuesta(json);
      setFormData(formVacio);
      setImagen(null);
      if (fileRef.current) fileRef.current.value = '';
      if (onCreated) onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="crear-equipo">
      <h2>Crear Nuevo Equipo</h2>

      <form className="form-equipo" onSubmit={handleSubmit}>
        <div className="campo">
          <label htmlFor="marca">Marca</label>
          <input
            id="marca"
            type="text"
            name="marca"
            value={formData.marca}
            onChange={handleChange}
            placeholder="Ej. Life Fitness"
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="categoria">Categoría</label>
          <input
            id="categoria"
            type="text"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            placeholder="Ej. Caminadora"
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="numero_serie">Número de serie</label>
          <input
            id="numero_serie"
            type="text"
            name="numero_serie"
            value={formData.numero_serie}
            onChange={handleChange}
            placeholder="Ej. SERIE-001"
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="estado">Estado</label>
          <input
            id="estado"
            type="text"
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            placeholder="Ej. operativo"
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="ubicacion">Ubicación</label>
          <input
            id="ubicacion"
            type="text"
            name="ubicacion"
            value={formData.ubicacion}
            onChange={handleChange}
            placeholder="Ej. Sala principal"
          />
        </div>

        <div className="campo">
          <label htmlFor="imagen">Imagen</label>
          <input
            id="imagen"
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => setImagen(e.target.files[0] || null)}
          />
        </div>

        <button type="submit" className="btn-primario" disabled={cargando}>
          {cargando ? 'Enviando...' : 'Enviar Equipo (POST)'}
        </button>
      </form>

      {error && (
        <div className="mensaje-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {respuesta && (
        <div className="mensaje-exito">
          <h4>¡Equipo creado con éxito!</h4>
          <pre>{JSON.stringify(respuesta, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}
