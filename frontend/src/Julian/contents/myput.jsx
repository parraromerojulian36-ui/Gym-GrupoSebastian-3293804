import { useRef, useState } from 'react';
import { EQUIPOS_URL } from '../api';

const formVacio = {
  marca: '',
  categoria: '',
  numero_serie: '',
  estado: '',
  ubicacion: '',
};

export function DetalleActualizarEquipo({ onUpdated }) {
  const [id, setId] = useState('1');
  const [formData, setFormData] = useState(formVacio);
  const [imagen, setImagen] = useState(null);
  const [imagenActual, setImagenActual] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const fileRef = useRef(null);

  const cargarEquipo = async (equipoId) => {
    if (!equipoId) return;

    setCargando(true);
    setError(null);
    setMensaje(null);

    try {
      const respuesta = await fetch(`${EQUIPOS_URL}${equipoId}/`);

      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      const datos = await respuesta.json();
      setFormData({
        marca: datos.marca ?? '',
        categoria: datos.categoria ?? '',
        numero_serie: datos.numero_serie ?? '',
        estado: datos.estado ?? '',
        ubicacion: datos.ubicacion ?? '',
      });
      setImagenActual(datos.imagen ?? null);
      setImagen(null);
      if (fileRef.current) fileRef.current.value = '';
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!id) return;

    setGuardando(true);
    setError(null);
    setMensaje(null);

    try {
      const data = new FormData();
      data.append('marca', formData.marca);
      data.append('categoria', formData.categoria);
      data.append('numero_serie', formData.numero_serie);
      data.append('estado', formData.estado);
      data.append('ubicacion', formData.ubicacion);
      if (imagen) data.append('imagen', imagen);

      const respuesta = await fetch(`${EQUIPOS_URL}${id}/`, {
        method: 'PUT',
        body: data,
      });

      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }

      const datos = await respuesta.json();
      setImagenActual(datos.imagen ?? null);
      setImagen(null);
      if (fileRef.current) fileRef.current.value = '';
      setMensaje(`Equipo #${datos.id_equipo} actualizado correctamente.`);
      if (onUpdated) onUpdated();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="actualizar-equipo">
      <h2>Actualizar Equipo</h2>

      <div className="buscador-equipo">
        <label htmlFor="equipo-id">ID del equipo</label>
        <div className="buscador-fila">
          <input
            id="equipo-id"
            type="number"
            min="1"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          <button
            type="button"
            className="btn-secundario"
            onClick={() => cargarEquipo(id)}
            disabled={cargando}
          >
            {cargando ? 'Cargando...' : 'Cargar'}
          </button>
        </div>
      </div>

      <form className="form-equipo" onSubmit={handleSubmit}>
        <div className="campo">
          <label htmlFor="up-marca">Marca</label>
          <input id="up-marca" type="text" name="marca" value={formData.marca} onChange={handleChange} required />
        </div>

        <div className="campo">
          <label htmlFor="up-categoria">Categoría</label>
          <input id="up-categoria" type="text" name="categoria" value={formData.categoria} onChange={handleChange} required />
        </div>

        <div className="campo">
          <label htmlFor="up-serie">Número de serie</label>
          <input id="up-serie" type="text" name="numero_serie" value={formData.numero_serie} onChange={handleChange} required />
        </div>

        <div className="campo">
          <label htmlFor="up-estado">Estado</label>
          <input id="up-estado" type="text" name="estado" value={formData.estado} onChange={handleChange} required />
        </div>

        <div className="campo">
          <label htmlFor="up-ubicacion">Ubicación</label>
          <input id="up-ubicacion" type="text" name="ubicacion" value={formData.ubicacion} onChange={handleChange} />
        </div>

        <div className="campo">
          <label htmlFor="up-imagen">Imagen</label>
          {imagenActual && (
            <img src={imagenActual} alt="Imagen actual" className="miniatura-equipo" />
          )}
          <input
            id="up-imagen"
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => setImagen(e.target.files[0] || null)}
          />
        </div>

        <button type="submit" className="btn-guardar" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar cambios (PUT)'}
        </button>
      </form>

      {error && <p className="mensaje-error">Hubo un error: {error}</p>}
      {mensaje && <p className="mensaje-exito">{mensaje}</p>}
    </section>
  );
}
