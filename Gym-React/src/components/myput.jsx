import { useEffect, useState } from 'react';

export function EditarEquipo({ id = '' }) {
  const [idEquipo, setIdEquipo] = useState(id);
  const [formData, setFormData] = useState({
    marca: '',
    categoria: '',
    numero_serie: '',
  });

  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [respuesta, setRespuesta] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!idEquipo) return;

    const cargarEquipo = async () => {
      setCargando(true);
      setError(null);
      setRespuesta(null);

      try {
        const res = await fetch(
          `http://127.0.0.1:8000/equipos/api/equipos/${idEquipo}/`
        );

        if (!res.ok) {
          throw new Error(`No se encontró el equipo #${idEquipo} (HTTP ${res.status})`);
        }

        const datos = await res.json();
        setFormData({
          marca: datos.marca || '',
          categoria: datos.categoria || '',
          numero_serie: datos.numero_serie || '',
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarEquipo();
  }, [idEquipo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idEquipo) return;

    setGuardando(true);
    setError(null);
    setRespuesta(null);

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/equipos/api/equipos/${idEquipo}/`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(JSON.stringify(data));
      }

      setRespuesta(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="tarjeta-crud">
      <h1>Editar Equipo</h1>

      <div className="campo-form">
        <label htmlFor="id-equipo-editar">ID Equipo:</label>
        <input
          id="id-equipo-editar"
          type="number"
          min="1"
          value={idEquipo}
          onChange={(e) => setIdEquipo(e.target.value)}
        />
      </div>

      {cargando && <p>Cargando equipo #{idEquipo}...</p>}

      <form onSubmit={handleSubmit}>
        <div className="campo-form">
          <label htmlFor="editar-marca">Marca: </label>
          <input
            id="editar-marca"
            type="text"
            name="marca"
            value={formData.marca}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo-form">
          <label htmlFor="editar-categoria">Categoría: </label>
          <input
            id="editar-categoria"
            type="text"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            required
          />
        </div>

        <div className="campo-form">
          <label htmlFor="editar-numero-serie">Número Serie: </label>
          <input
            id="editar-numero-serie"
            type="text"
            name="numero_serie"
            value={formData.numero_serie}
            onChange={handleChange}
            required
          />
        </div>

        <br />
        <button
          type="submit"
          className="btn-primario"
          disabled={guardando || cargando}
        >
          {guardando ? 'Actualizando...' : 'Guardar Cambios'}
        </button>
      </form>

      {error && (
        <div className="alerta-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      {respuesta && (
        <div className="alerta-ok">
          <h4>¡Equipo actualizado con éxito!</h4>
        </div>
      )}
    </section>
  );
}
