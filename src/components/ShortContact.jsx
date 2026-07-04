import React from 'react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';

const ShortContact = () => {
  return (
    <section style={{ padding: '100px 0', textAlign: 'center' }}>
      <div className="container reveal" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div className="font-mono text-gradient" style={{ marginBottom: '16px', fontSize: '0.9rem', fontWeight: 600 }}>/ 04 LET'S TALK</div>
        <h2 style={{ fontSize: '3.5rem', fontWeight: 700, marginBottom: '24px', letterSpacing: '-1px' }}>Ready to Build?</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '40px' }}>
          Whether you have a specific project in mind, want to discuss AI integration, or just want to say hi, my inbox is open!
        </p>
        <Magnetic strength={0.2}>
          <Link to="/contact" className="btn-primary" style={{ display: 'inline-flex', padding: '16px 32px', borderRadius: '8px', fontSize: '1.1rem' }}>
            Reach Out Now
          </Link>
        </Magnetic>
      </div>
    </section>
  );
};

export default ShortContact;
