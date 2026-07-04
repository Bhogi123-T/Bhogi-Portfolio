import React from 'react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';

const ShortSkills = () => {
  const topSkills = ['Python', 'TypeScript', 'React.js', 'FastAPI', 'LangChain', 'PostgreSQL', 'TensorFlow', 'Docker'];
  
  return (
    <section style={{ padding: '80px 0' }}>
      <div className="container reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div className="font-mono text-gradient" style={{ marginBottom: '16px', fontSize: '0.9rem', fontWeight: 600 }}>/ 02 CAPABILITIES</div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '24px' }}>Core Arsenal</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '600px', marginBottom: '32px' }}>
          A quick look at the technologies I use to build scalable products and intelligent agents.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', maxWidth: '800px', marginBottom: '40px' }}>
          {topSkills.map((skill, i) => (
            <span key={i} className="card" style={{ padding: '12px 20px', fontSize: '1rem', fontWeight: 500, borderRadius: '8px' }}>
              {skill}
            </span>
          ))}
        </div>
        <Magnetic strength={0.2}>
          <Link to="/skills" className="btn-outline" style={{ display: 'inline-flex', padding: '12px 24px', borderRadius: '8px' }}>
            View Full Arsenal
          </Link>
        </Magnetic>
      </div>
    </section>
  );
};

export default ShortSkills;
