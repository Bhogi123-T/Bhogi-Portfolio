import React from 'react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';
import TiltCard from './TiltCard';

const GithubIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const ShortProjects = () => {
  const projects = [
    {
      title: "AQUA",
      subtitle: "Water Management",
      description: "A multi-tier web application focusing on water management, providing intuitive UI for related services.",
      tech: ["HTML", "Web Design"],
      link: "https://github.com/Bhogi123-T/AQUA",
      image: "/images/projects/aqua.png"
    },
    {
      title: "NEXA AI",
      subtitle: "PDF Chatbot",
      description: "Conversational AI chatbot enabling users to upload PDFs and query them using a custom RAG architecture.",
      tech: ["LangChain", "RAG", "Flask"],
      link: "#",
      image: "/images/projects/nexa.png"
    },
    {
      title: "Interview Prep",
      subtitle: "Curated Platform",
      description: "A comprehensive platform with curated resources and practice modules for candidate preparation.",
      tech: ["Python", "Full Stack"],
      link: "https://github.com/Bhogi123-T/Ultimate-Interview-prep-platform",
      image: "/images/projects/interview.png"
    }
  ];

  return (
    <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.2)' }}>
      <div className="container reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="font-mono text-gradient" style={{ marginBottom: '16px', fontSize: '0.9rem', fontWeight: 600 }}>/ 03 HIGHLIGHTS</div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '40px', textAlign: 'center' }}>Top Projects</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', width: '100%', maxWidth: '1100px', marginBottom: '50px' }}>
          {projects.map((project, idx) => (
            <TiltCard key={idx} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              
              {/* Mockup Window Top */}
              <div style={{ 
                background: 'linear-gradient(135deg, rgba(20,20,25,0.8), rgba(10,10,15,0.9))',
                height: '220px',
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
                  </div>
                  <div className="font-mono" style={{ margin: '0 auto', fontSize: '0.7rem', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.3)', padding: '4px 12px', borderRadius: '4px' }}>
                    bhogi.dev / {project.title.toLowerCase().replace(/ /g, '-')}
                  </div>
                </div>
                
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '12px' }}>
                  <img 
                    src={project.image} 
                    alt={`${project.title} Mockup`} 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top',
                      borderRadius: '4px',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }} 
                  />
                </div>
              </div>

              {/* Details Bottom */}
              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{project.title}</h3>
                  <div className="font-mono text-gradient" style={{ fontSize: '0.9rem', fontWeight: 600 }}>/ 0{idx + 1}</div>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                  {project.tech.map((t, i) => (
                    <span key={i} className="badge" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text-muted)', padding: '4px 10px' }}>{t}</span>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px', display: 'flex', justifyContent: 'center' }}>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-main)', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-2)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-main)'}>
                    <GithubIcon /> Code
                  </a>
                </div>
              </div>

            </TiltCard>
          ))}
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
