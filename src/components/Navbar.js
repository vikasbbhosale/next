"use client";

import React, { useState } from 'react'
import Link from 'next/link'
import "./navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [isLight, setIsLight] = useState(true)

  const toggleMenu = () => setIsOpen(!isOpen)
  const toggleTheme = () => setIsDark(!isDark)
  const toggleLight = () => setIsLight(!isLight)

  return (
    <div className={`navbar-container ${isDark ? 'dark' : 'light'}`}>
    <nav className={`main-nav ${isLight ? 'light' : 'dark'}`}>
      <div className="navbar-content">
        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle navigation">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
       
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <Link className='links' href="/home"   >Home</Link>
          <Link className='links' href="/about">About</Link>
          <Link className='links' href="/contact">Contact</Link>
          <Link className='links' href="/services">Services</Link>
        </div>
         <button className="theme-toggle" onClick={toggleTheme} >
          {isDark ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
    </div>
  )
}

export default Navbar;