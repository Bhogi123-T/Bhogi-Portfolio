import React from 'react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';

const ShortIntro = () => {
  return (
    <section style={{ padding: '60px 0 120px', textAlign: 'center' }}>
      <div className="container reveal" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 className="font-cinzel text-gradient" style={{ 
          fontSize: 'clamp(2rem, 5vw, 3rem)', 
          marginBottom: '24px',
          fontWeight: 700,
          letterSpacing: '1px'
        }}>
          Hi, I'm Bhogeswara
        </h2>
        <p style={{ 
          fontSize: '1.1rem', 
          color: 'var(--text-muted)', 
          lineHeight: 1.8, 
          marginBottom: '40px',
          padding: '0 20px'
        }}>
          I'm an AI Engineer and Website Developer focused on building intelligent systems and creating seamless digital experiences. Whether it's architecting RAG pipelines or crafting stunning web interfaces, I thrive on turning complex problems into elegant solutions.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Magnetic strength={0.2}>
            <Link to="/about" className="btn-outline" style={{ display: 'inline-flex', padding: '14px 28px', borderRadius: '8px', fontSize: '1rem' }}>
              Learn More About Me
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};

export default ShortIntro;
