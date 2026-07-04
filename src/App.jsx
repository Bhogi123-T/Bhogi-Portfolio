import React, { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Preloader from './components/Preloader'
import CanvasBackground from './components/CanvasBackground'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShortIntro from './components/ShortIntro'
import ShortAbout from './components/ShortAbout'
import ShortSkills from './components/ShortSkills'
import ShortProjects from './components/ShortProjects'
import ShortContact from './components/ShortContact'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useScrollReveal } from './hooks/useScrollReveal'
import './index.css'

function App() {
  useScrollReveal();

  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app-container">
      <Preloader />
      <CustomCursor />
      <CanvasBackground />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <ShortIntro />
              <ShortAbout />
              <ShortSkills />
              <ShortProjects />
              <ShortContact />
            </>
          } />
          <Route path="/about" element={<div className="reveal"><About /></div>} />
          <Route path="/skills" element={<div className="reveal"><Skills /></div>} />
          <Route path="/projects" element={<div className="reveal"><Projects /></div>} />
          <Route path="/contact" element={<div className="reveal"><Contact /></div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
