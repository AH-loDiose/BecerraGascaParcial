import logo from '../../assets/logo-uniamazonia.png'
import './Encabezado.css'

function Encabezado() {
  return (
    <header className="encabezado">
      <div className="encabezado-contenido">
        <img
          src={logo}
          alt="Logotipo de la Universidad de la Amazonia"
          className="encabezado-logo"
        />
        <div className="encabezado-texto">
          <p className="encabezado-institucion">Universidad de la Amazonia</p>
          <h1>Bienestar Universitario</h1>
          <p className="encabezado-subtitulo">
            Espacios para el desarrollo integral de la comunidad universitaria
          </p>
        </div>
      </div>
    </header>
  )
}

export default Encabezado
