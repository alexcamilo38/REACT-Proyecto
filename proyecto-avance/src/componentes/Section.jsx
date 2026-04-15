//import React from 'react'
import "./Section.css"
const Section = () => {
  return (
       <section className="hero">
      <div className="content">
        <h1 className="main-title">EASY<span>MATRIC</span></h1>
        <p>
          EasyMatric nace como una solución tecnológica ante las dificultades del proceso tradicional de matrícula en instituciones públicas, el cual suele ser lento, desorganizado y poco accesible. Nuestra plataforma propone un sistema digital centralizado donde los estudiantes, acudientes y administradores pueden interactuar de forma eficiente, permitiendo realizar inscripciones, gestionar cupos, consultar información académica y acceder a servicios educativos desde un solo lugar. ¿Qué buscamos? Optimizar, agilizar y modernizar el proceso de matrícula, garantizando mayor transparencia, organización y facilidad de uso para toda la comunidad educativa.
        </p>
        <button className="btn-main">Comenzar proceso de matrícula</button>
      </div>
      <div className="hero-image">
        <img src="/imagen/images.jpg" alt="estudiantes" />
      </div>
    </section>
  )
}

export default Section
