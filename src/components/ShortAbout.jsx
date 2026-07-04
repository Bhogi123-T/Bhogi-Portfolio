import React from 'react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';

const ShortAbout = () => {
  return (
    <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.2)' }}>
      <div className="container reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div className="font-mono text-gradient" style={{ marginBottom: '16px', fontSize: '0.9rem', fontWeight: 600 }}>/ 01 BACKGROUND</div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '24px' }}>Brief Background</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '700px', marginBottom: '32px' }}>
          Currently in my final year pursuing a B.E. in Computer Science (Artificial Intelligence) at SIST, Chennai. My academic focus heavily revolves around applied AI, while my independent work bridges the gap between complex ML backends and highly polished front-end architectures.
        </p>
        <Magnetic strength={0.2}>
          <Link to="/about" className="btn-outline" style={{ display: 'inline-flex', padding: '12px 24px', borderRadius: '8px' }}>
            Read Full Journey
          </Link>
        </Magnetic>
      </div>
    </section>
  );
};

export default ShortAbout;
