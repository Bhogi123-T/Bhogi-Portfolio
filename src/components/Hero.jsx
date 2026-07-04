import { Mail, FileText } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import Magnetic from './Magnetic';

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Hero = () => {
  return (
    <section id="home" style={{ 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '60px'
    }}>
      <div className="container reveal" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '24px'
      }}>
        
        <div className="badge">
          CSE (AI) FINAL-YEAR • SIST CHENNAI
        </div>

        <h1 className="font-water text-gradient" style={{ 
          fontSize: 'clamp(3.5rem, 8vw, 6rem)',
          fontWeight: 400,
          lineHeight: 1.2,
          letterSpacing: '1px'
        }}>
          Bhogeswara Rao T.
        </h1>

        <div className="font-mono" style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
          AI Engineer<span className="cursor-blink">|</span>
        </div>

        <p style={{
          fontSize: '1rem',
          color: 'var(--text-muted)',
          maxWidth: '550px',
          marginTop: '8px',
          marginBottom: '16px',
          lineHeight: 1.7
        }}>
          Building on the application layer of AI — RAG pipelines, LLM orchestration, and full-stack products. Based in Chennai, targeting AI Engineering roles.
        </p>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Magnetic strength={0.3}>
            <a href="#projects" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1rem', display: 'inline-block' }}>
              EXPLORE WORK
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <a href="#contact" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1rem', display: 'inline-block' }}>
              CONTACT ME
            </a>
          </Magnetic>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <a href="https://github.com/Bhogi123-T" target="_blank" rel="noopener noreferrer" className="btn-icon">
            <GithubIcon />
          </a>
          <a href="https://linkedin.com/in/bhogeswara-rao-thirumalasetti" target="_blank" rel="noopener noreferrer" className="btn-icon">
            <LinkedinIcon />
          </a>
          <a href="mailto:bhogeswararaothirumalasetti@gmail.com" className="btn-icon">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
