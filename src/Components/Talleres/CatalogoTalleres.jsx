import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../Firebase/confing'
import './CatalogoTalleres.css'

function CatalogoTalleres({ tallerSeleccionado, onSeleccionar }) {
  const [talleres, setTalleres] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const obtenerTalleres = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'talleres'))
        const lista = snapshot.docs.map((doc) => {
          const { titulo = '', instructor = '', horario = '' } = doc.data()
          return {
            id: doc.id,
            titulo: titulo.trim(),
            instructor: instructor.trim(),
            horario: horario.trim(),
          }
        })
        const ordenDias = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
        const posicionDia = (horario) => {
          const indice = ordenDias.indexOf(horario.split(' ')[0].toLowerCase())
          return indice === -1 ? ordenDias.length : indice
        }
        lista.sort((a, b) => posicionDia(a.horario) - posicionDia(b.horario))
        setTalleres(lista)
      } catch (err) {
        console.error('Error al consultar talleres:', err)
        setError('No se pudieron cargar los talleres.')
      } finally {
        setCargando(false)
      }
    }

    obtenerTalleres()
  }, [])

  const separarHorario = (horario) => {
    const [dia, ...resto] = horario.split(' ')
    return { dia, hora: resto.join(' ') }
  }

  let contenido
  if (cargando) {
    contenido = <p className="catalogo-mensaje">Cargando talleres...</p>
  } else if (error) {
    contenido = (
      <p className="catalogo-mensaje catalogo-error" role="alert">{error}</p>
    )
  } else if (talleres.length === 0) {
    contenido = <p className="catalogo-mensaje">No hay talleres registrados.</p>
  } else {
    contenido = (
      <ul className="catalogo-lista">
        {talleres.map((taller) => {
          const seleccionado = tallerSeleccionado?.id === taller.id
          const { dia, hora } = separarHorario(taller.horario)
          return (
            <li
              key={taller.id}
              className={`catalogo-item ${seleccionado ? 'seleccionado' : ''}`}
            >
              <span className="catalogo-dia">{dia}</span>

              <div className="catalogo-info">
                <h3>{taller.titulo}</h3>
                <dl>
                  <div>
                    <dt>Instructor</dt>
                    <dd>{taller.instructor}</dd>
                  </div>
                  <div>
                    <dt>Horario</dt>
                    <dd>{hora || taller.horario}</dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                className="catalogo-boton"
                aria-pressed={seleccionado}
                onClick={() => onSeleccionar?.(taller)}
              >
                {seleccionado ? 'Seleccionado' : 'Seleccionar'}
              </button>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <section className="catalogo" aria-labelledby="catalogo-titulo">
      <div className="catalogo-cabecera">
        <h2 id="catalogo-titulo">Talleres disponibles</h2>
        <p className="catalogo-descripcion">
          Elige el taller en el que deseas participar este semestre.
        </p>
      </div>
      {contenido}
    </section>
  )
}

export default CatalogoTalleres
