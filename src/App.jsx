import { useState } from 'react'
import Encabezado from './Components/Encabezado/Encabezado'
import CatalogoTalleres from './Components/Talleres/CatalogoTalleres'
import FichaInscripcion from './Components/Inscripcion/FichaInscripcion'
import './App.css'

function App() {
  const [tallerSeleccionado, setTallerSeleccionado] = useState(null)

  return (
    <>
      <Encabezado />
      <main className="app-contenido">
        <CatalogoTalleres
          tallerSeleccionado={tallerSeleccionado}
          onSeleccionar={setTallerSeleccionado}
        />
        <FichaInscripcion
          key={tallerSeleccionado?.id}
          taller={tallerSeleccionado}
        />
      </main>
    </>
  )
}

export default App
