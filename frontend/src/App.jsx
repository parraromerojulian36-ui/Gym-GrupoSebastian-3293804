// App principal: une los frontends de Julian, Vanessa y Jesus.
// El código de cada persona está en su propia carpeta (src/Julian, src/Vanessa, src/Jesus).
import { useState } from 'react'
import './union.css'

import AppJulian from './Julian/App.jsx'
import AppVanessa from './Vanessa/App.jsx'
import AppJesus from './Jesus/App.jsx'

// Con "?inline" el CSS llega como texto y solo se aplica en la sección abierta.
// Así los estilos de uno (body, main, .btn-primario...) no dañan los de otro.
import julianIndex from './Julian/index.css?inline'
import julianApp from './Julian/App.css?inline'
import vanessaIndex from './Vanessa/index.css?inline'
import vanessaApp from './Vanessa/App.css?inline'
import vanessaEquipos from './Vanessa/styles/equipos.css?inline'
import jesusIndex from './Jesus/index.css?inline'
import jesusStyle from './Jesus/components/style.css?inline'

const SECCIONES = [
  {
    id: 'julian',
    texto: 'Inventario · Julian',
    Componente: AppJulian,
    estilos: julianIndex + julianApp,
  },
  {
    id: 'vanessa',
    texto: 'Equipos · Vanessa',
    Componente: AppVanessa,
    estilos: vanessaIndex + vanessaApp + vanessaEquipos,
  },
  {
    id: 'jesus',
    texto: 'Ejercicios · Jesus',
    Componente: AppJesus,
    estilos: jesusIndex + jesusStyle,
  },
]

function App() {
  const [activa, setActiva] = useState('julian')
  const { Componente, estilos } = SECCIONES.find((s) => s.id === activa)

  return (
    <>
      <style>{estilos}</style>

      <nav className="union-nav">
        {SECCIONES.map((s) => (
          <button
            key={s.id}
            type="button"
            className={s.id === activa ? 'union-activo' : ''}
            onClick={() => setActiva(s.id)}
          >
            {s.texto}
          </button>
        ))}
      </nav>

      <div className="union-contenido">
        <Componente />
      </div>
    </>
  )
}

export default App
