import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'all 0.3s ease',
      padding: scrolled ? '15px 0' : '25px 0',
      background: scrolled ? 'var(--glass-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <a href="#" className="font-serif" style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
          Bhogi<span className="text-copper" style={{ fontStyle: 'italic' }}>.T</span>
        </a>
        <ul style={{ display: 'flex', gap: '30px', fontWeight: 500, fontSize: '0.9rem' }}>
          <li><a href="#about" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }} onMouseOver={e => e.target.style.color = 'var(--text-muted)'} onMouseOut={e => e.target.style.color = 'var(--text-main)'}>About</a></li>
          <li><a href="#skills" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }} onMouseOver={e => e.target.style.color = 'var(--text-muted)'} onMouseOut={e => e.target.style.color = 'var(--text-main)'}>Skills</a></li>
          <li><a href="#projects" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }} onMouseOver={e => e.target.style.color = 'var(--text-muted)'} onMouseOut={e => e.target.style.color = 'var(--text-main)'}>Projects</a></li>
          <li><a href="#contact" style={{ transition: 'color 0.2s', color: 'var(--text-main)' }} onMouseOver={e => e.target.style.color = 'var(--text-muted)'} onMouseOut={e => e.target.style.color = 'var(--text-main)'}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
