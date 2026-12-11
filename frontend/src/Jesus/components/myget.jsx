import { useEffect, useState } from 'react';

export function ListaProductos() {
  const [ARRE_eje, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const respuesta = await fetch('http://127.0.0.1:8000/api/ejercicios/');
        
        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        setProductos(datos);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  if (cargando) return <p>Cargando ejercicios...</p>;
  if (error) return <p>Hubo un error: {error}</p>;

  return (
    <div>
      <h1>Todos los Ejercicios</h1>
      
      <ul>
        {ARRE_eje.map((ejercicio) => (
          <li key={ejercicio.id_ejercicio}>
            <h3># {ejercicio.id_ejercicio} Nombre: {ejercicio.nombre_ejercicio}</h3>
            <p><strong>Grupo muscular:</strong> {ejercicio.grupo_muscular}</p>
            <p><strong>Tipo de ejercicio:</strong> {ejercicio.tipo_ejercicio}</p>
            <p><strong>Descripción:</strong> {ejercicio.descripcion_tecnica}</p>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}