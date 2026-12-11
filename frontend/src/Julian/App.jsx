import { useState } from 'react'
// Los estilos (App.css) se cargan desde src/App.jsx
import DiseñoHome from './contents/home.jsx'
import Inicio from './contents/inicio.jsx'
import Equipos from './contents/Equipos.jsx'

function App() {
  const [vista, setVista] = useState('inicio')

  return (
    <div>
      <DiseñoHome vista={vista} onNavegar={setVista} />

      {vista === 'inicio' && (
        <Inicio onVerEquipos={() => setVista('equipos')} />
      )}

      {vista === 'equipos' && <Equipos />}
    </div>
  )
}

export default App
