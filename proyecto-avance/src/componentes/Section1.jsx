//import React from 'react'
import "./Section1.css"
const Section1 = () => {
  return (
     <section className="how-it-works">
      <h2 className="section-title">¿CÓMO FUNCIONAMOS?</h2>
      <div className="grid-cards">
        <div className="card">
          <p>Busca la institución de tu elección y matricúlate de manera fácil y desde casa con la ayuda de nuestro sistema.</p>
          <img src="/icono-buscar.png" alt="icono" />
        </div>
        <div className="card">
          <p>Selecciona los módulos que deseas y verifica la disponibilidad de horarios, nuestro sistema te ayuda a reforzar tu conocimiento.</p>
          <img src="/icono-laptop.png" alt="icono" />
        </div>
        <div className="card">
          <p>Regístrate fácilmente y accede a nuestro portal estudiantil con tu usuario y contraseña. ¡Es rápido y seguro!</p>
          <img src="/icono-seguridad.png" alt="icono" />
        </div>
      </div>
    </section>
  )
}

export default Section1
