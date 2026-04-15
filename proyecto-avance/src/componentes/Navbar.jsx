//import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
       <header className="navbar">
      <div className="logo-container">
        <img src="/imagen/logo.png" alt="logo" className="main-logo" />
      </div>
      <nav>
        <a href="#">INICIO</a>
        <a href="#">PESTAÑAS</a>
        <a href="#">INFORMACIÓN</a>
        <a href="#">CONTACTO</a>
        <a href="#">AYUDA</a>
      </nav>
    </header>
    
  )
}

export default Navbar

