import LogoSena from '../assets/LogoSena.png'

function DiseñoHome({ vista, onNavegar }) {
  return (
    <header className="HomeHeader">
      <div className="header-brand">
        <span className="header-logo">
          <img src={LogoSena} alt="Logo Sena" width={100} height={100} />
        </span>
        <div>
          <h1>Sena Gym Manager</h1>
          <p>Gestión de Equipos Sena</p>
        </div>
      </div>

      <nav className="header-nav">
        <button
          type="button"
          className={`nav-link${vista === 'inicio' ? ' nav-activo' : ''}`}
          onClick={() => onNavegar('inicio')}
        >
          Inicio
        </button>
        <button
          type="button"
          className={`nav-link${vista === 'equipos' ? ' nav-activo' : ''}`}
          onClick={() => onNavegar('equipos')}
        >
          Equipos
        </button>
      </nav>
    </header>
  )
}

export default DiseñoHome
