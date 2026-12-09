import { useState } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../../Firebase/confing'
import './FichaInscripcion.css'

const formularioInicial = {
  participantes: '',
  programaAcademico: '',
  telefono: '',
}

function FichaInscripcion({ taller }) {
  const [formulario, setFormulario] = useState(formularioInicial)
  const [enviando, setEnviando] = useState(false)
  const [mensajeExito, setMensajeExito] = useState('')
  const [error, setError] = useState('')

  if (!taller) {
    return (
      <section className="ficha" aria-labelledby="ficha-titulo">
        <div className="ficha-cabecera">
          <h2 id="ficha-titulo">Ficha de inscripción</h2>
        </div>
        <div className="ficha-cuerpo">
          <p className="ficha-aviso">
            Selecciona un taller de la lista para diligenciar tu inscripción.
          </p>
        </div>
      </section>
    )
  }

  const manejarCambio = (e) => {
    const { name, value } = e.target
    setFormulario({ ...formulario, [name]: value })
    setMensajeExito('')
    setError('')
  }

  const manejarEnvio = async (e) => {
    e.preventDefault()

    const participantes = formulario.participantes.trim()
    const programaAcademico = formulario.programaAcademico.trim()
    const telefono = formulario.telefono.trim()

    if (!participantes || !programaAcademico || !telefono) {
      setError('Todos los campos son obligatorios.')
      return
    }
    if (!/^\d{7,10}$/.test(telefono)) {
      setError('El teléfono debe tener entre 7 y 10 dígitos.')
      return
    }

    setEnviando(true)
    try {
      await addDoc(collection(db, 'inscripciones'), {
        taller: taller.titulo,
        instructor: taller.instructor,
        participantes,
        programaAcademico,
        telefono,
      })
      setMensajeExito(`Tu inscripción en ${taller.titulo} fue registrada correctamente.`)
      setFormulario(formularioInicial)
    } catch (err) {
      console.error('Error al guardar la inscripción:', err)
      setError('No se pudo guardar la inscripción. Intenta de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="ficha" aria-labelledby="ficha-titulo">
      <div className="ficha-cabecera">
        <h2 id="ficha-titulo">Ficha de inscripción</h2>
      </div>

      <div className="ficha-cuerpo">
        <div className="ficha-resumen">
          <p className="ficha-resumen-etiqueta">Taller seleccionado</p>
          <h3>{taller.titulo}</h3>
          <dl>
            <div>
              <dt>Instructor</dt>
              <dd>{taller.instructor}</dd>
            </div>
            <div>
              <dt>Horario</dt>
              <dd>{taller.horario}</dd>
            </div>
          </dl>
        </div>

        <form className="ficha-formulario" onSubmit={manejarEnvio} noValidate>
          <label className="ficha-campo">
            <span>Nombre del estudiante</span>
            <input
              type="text"
              name="participantes"
              value={formulario.participantes}
              onChange={manejarCambio}
              placeholder="Nombres y apellidos"
              autoComplete="name"
              required
            />
          </label>

          <label className="ficha-campo">
            <span>Carrera</span>
            <input
              type="text"
              name="programaAcademico"
              value={formulario.programaAcademico}
              onChange={manejarCambio}
              placeholder="Programa académico"
              required
            />
          </label>

          <label className="ficha-campo">
            <span>Teléfono</span>
            <input
              type="tel"
              name="telefono"
              value={formulario.telefono}
              onChange={manejarCambio}
              placeholder="Ej. 3101234567"
              inputMode="numeric"
              autoComplete="tel"
              required
            />
          </label>

          {error && (
            <p className="ficha-error" role="alert">{error}</p>
          )}

          <button type="submit" className="ficha-boton" disabled={enviando}>
            {enviando ? 'Guardando...' : 'Confirmar inscripción'}
          </button>
        </form>

        {mensajeExito && (
          <div className="ficha-exito" role="status">
            <strong>Inscripción registrada</strong>
            <p>{mensajeExito}</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default FichaInscripcion
