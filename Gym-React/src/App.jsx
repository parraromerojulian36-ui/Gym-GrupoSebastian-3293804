import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import './styles/equipos.css'
import EliminarEquipo from './components/mydelete.jsx'
import { Listaequipos } from './components/myget.jsx'
import CrearEquipo from './components/mypost.jsx'
import { EditarEquipo } from './components/myput.jsx'

function App() {

  return (
    <>
      <EliminarEquipo />
      <Listaequipos />
      <CrearEquipo />
      <EditarEquipo />
    </>
  )
}

export default App
