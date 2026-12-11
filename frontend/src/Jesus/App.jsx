import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
//import './App.css'
import { ListaProductos } from './components/myget'
import { EliminarProducto } from './components/mydelete'
import CrearProducto from './components/mypost'
import { DetalleProducto } from './components/myput'
// Los estilos (components/style.css) se cargan desde src/App.jsx

function App() {
  const [count, setCount] = useState(0)

  return (
       <div className="todo">
         <h1 className="h1">GYM</h1>
  
         <nav className="botones">
           <button onClick={() => setCount('get')}>Ver Ejercicios (GET)</button>
           <button onClick={() => setCount('post')}>Crear Ejercicios (POST)</button>
           <button onClick={() => setCount('put')}>Editar Ejercicios (PUT)</button>
           <button onClick={() => setCount('delete')}>Eliminar Ejercicios (DELETE)</button>
         </nav>
  
         <main>
           {count === 'get' && <ListaProductos />}
           {count === 'post' && <CrearProducto />}
           {count === 'put' && <DetalleProducto />}
           {count === 'delete' && <EliminarProducto />}
         </main>
       </div>
    );
}

export default App
