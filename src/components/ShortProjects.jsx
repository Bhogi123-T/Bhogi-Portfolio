import React from 'react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';
import TiltCard from './TiltCard';

const ShortProjects = () => {
  return (
    <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.2)' }}>
      <div className="container reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="font-mono text-gradient" style={{ marginBottom: '16px', fontSize: '0.9rem', fontWeight: 600 }}>/ 03 HIGHLIGHTS</div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '40px', textAlign: 'center' }}>Top Projects</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', width: '100%', maxWidth: '900px', marginBottom: '40px' }}>
          
          <TiltCard className="card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '8px' }}>NEXA AI Assistant</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px', fontSize: '0.95rem' }}>Conversational AI chatbot enabling users to upload PDFs and query them using a custom RAG architecture.</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="badge">LangChain</span>
              <span className="badge">RAG</span>
            </div>
          </TiltCard>
          
          <TiltCard className="card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '8px' }}>Aquasphere</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px', fontSize: '0.95rem' }}>Full-stack web and mobile app for water usage monitoring with real-time alerts and complex dashboards.</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="badge">Python</span>
              <span className="badge">Flask</span>
            </div>
          </TiltCard>

        </div>

        <Magnetic strength={0.2}>
          <Link to="/projects" className="btn-outline" style={{ display: 'inline-flex', padding: '12px 24px', borderRadius: '8px' }}>
            View All Projects
          </Link>
        </Magnetic>
      </div>
    </section>
  );
};

export default ShortProjects;
