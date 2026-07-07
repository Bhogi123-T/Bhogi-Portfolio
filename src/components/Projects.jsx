import { useState } from 'react';
import ScrambleText from './ScrambleText';
import TiltCard from './TiltCard';

const GithubIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const ExternalLinkIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);
const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredProjects = [
    {
      title: "AQUA",
      subtitle: "Water Management",
      year: "2023",
      tech: ["HTML", "Web Design"],
      description: "A web application focusing on water management, providing intuitive UI for related services. A multi-tier project for effective tracking and resolution.",
      links: { github: "https://github.com/Bhogi123-T/AQUA" },
      image: "/images/projects/aqua.png"
    },
    {
      title: "NEXA AI Assistant",
      subtitle: "PDF Chatbot",
      year: "2025",
      tech: ["Flask", "LangChain", "RAG", "FAISS"],
      description: "Conversational AI chatbot enabling users to upload PDFs and query them using a custom Retrieval-Augmented Generation (RAG) architecture for highly precise, context-aware answers.",
      links: { github: "#", demo: "#" },
      image: "/images/projects/nexa.png"
    },
    {
      title: "AR/VR Experience (Meditation-VR)",
      subtitle: "Beebox Studios",
      year: "2026",
      tech: ["C#", "Unity", "AR/VR Frameworks"],
      description: "Built highly immersive 3D interactive AR/VR environments during an intensive industry training program at IIT Madras Research Park, Chennai.",
      links: { github: "https://github.com/Bhogi123-T/Meditation-VR", demo: "#" },
      image: "/images/projects/ar_vr.png"
    },
    {
      title: "Ultimate Interview Prep Platform",
      subtitle: "Interview Preparation",
      year: "2024",
      tech: ["Python", "Full Stack"],
      description: "A comprehensive interview preparation platform with curated resources and practice modules to help candidates land their dream jobs.",
      links: { github: "https://github.com/Bhogi123-T/Ultimate-Interview-prep-platform" },
      image: "/images/projects/interview.png"
    },
    {
      title: "Openenv Ticket Routing",
      subtitle: "Automated Support System",
      year: "2024",
      tech: ["Python", "Automation"],
      description: "An automated ticket routing system built with Python to streamline support requests and optimize issue resolution workflows.",
      links: { github: "https://github.com/Bhogi123-T/Openenv-Ticket-Routing" },
      image: "/images/projects/ticket_routing.png"
    },
    {
      title: "Smart DSA Practice Tracker",
      subtitle: "Learning Optimizer",
      year: "2024",
      tech: ["HTML", "CSS", "JavaScript"],
      description: "A web application to track Data Structures and Algorithms practice progress, monitor completion, and optimize the learning journey.",
      links: { github: "https://github.com/Bhogi123-T/Smart-DSA-practice-Tracker" },
      image: "/images/projects/dsa_tracker.png"
    },
    {
      title: "MediSync",
      subtitle: "Healthcare Synchronization",
      year: "2024",
      tech: ["HTML", "JavaScript", "Frontend"],
      description: "A healthcare platform for managing patient records and appointments to ensure seamless synchronization across medical facilities.",
      links: { github: "https://github.com/Bhogi123-T/MediSync" },
      image: "/images/projects/medisync.png"
    },
    {
      title: "Local Problem Solving System",
      subtitle: "Community Platform",
      year: "2024",
      tech: ["HTML", "CSS", "JS"],
      description: "A localized platform for identifying, tracking, and resolving community or organizational problems efficiently.",
      links: { github: "https://github.com/Bhogi123-T/Local-Problem-Solving-System" },
      image: "/images/projects/problem_solving.png"
    }
  ];

  const activeProject = featuredProjects[activeIndex];

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div className="container">
        
        <div style={{ marginBottom: '60px' }}>
          <div className="font-mono text-gradient" style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '12px' }}>/ 03</div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
            <ScrambleText text="Featured Projects" />
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.05rem', lineHeight: 1.7, marginTop: '16px' }}>
            An indexed selection of my engineering work — focusing on LLMs, RAG, and scalable full-stack products. Select a project to preview details.
          </p>
        </div>

        {/* Master-Detail Layout */}
        <div className="projects-layout" style={{ display: 'grid', gap: '40px', alignItems: 'start' }}>
          
          {/* Left Column: Master List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {featuredProjects.map((project, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div 
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className="reveal"
                  style={{
                    display: 'flex',
                    gap: '24px',
                    padding: '32px 24px',
                    background: isActive ? 'var(--glass-bg)' : 'transparent',
                    border: '1px solid',
                    borderColor: isActive ? 'var(--glass-hover-border)' : 'transparent',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    backdropFilter: isActive ? 'blur(20px)' : 'none',
                    opacity: isActive ? 1 : 0.6
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) e.currentTarget.style.opacity = '1';
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) e.currentTarget.style.opacity = '0.6';
                  }}
                >
                  <div className="font-mono" style={{ fontSize: '1.5rem', color: isActive ? 'var(--accent-2)' : 'var(--text-muted)' }}>
                    0{idx + 1}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-main)' }}>{project.title}</h3>
                      {isActive && <span className="badge" style={{ fontSize: '0.65rem', padding: '4px 8px' }}>FEATURED</span>}
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                      {project.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detail Panel */}
          <TiltCard className="card" style={{ position: 'sticky', top: '100px', padding: 0 }}>
            
            {/* Mockup Window */}
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(20,20,25,0.8), rgba(10,10,15,0.9))',
              height: '300px',
              borderBottom: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              {/* MacOS Window Header */}
              <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
                </div>
                <div className="font-mono" style={{ margin: '0 auto', fontSize: '0.75rem', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.3)', padding: '4px 16px', borderRadius: '4px' }}>
                  bhogi.dev / {activeProject.title.toLowerCase().replace(/ /g, '-')}
                </div>
              </div>
              
              {/* Mockup Content Area */}
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '12px' }}>
                 {/* Abstract UI representation based on active project */}
                  <img 
                    src={activeProject.image} 
                    alt={`${activeProject.title} Mockup`} 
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

            {/* Detail Content */}
            <div style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>{activeProject.title}</h3>
                <div className="font-mono text-gradient" style={{ fontSize: '1rem', fontWeight: 600 }}>/ 0{activeIndex + 1}</div>
              </div>
              
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                {activeProject.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                {activeProject.tech.map((tech, idx) => (
                  <span key={idx} className="badge" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)', color: 'var(--text-muted)' }}>
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                {activeProject.links.github && (
                  <a href={activeProject.links.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-main)', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-2)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-main)'}>
                    <GithubIcon size={18} /> Code
                  </a>
                )}
                {activeProject.links.demo && (
                  <a href={activeProject.links.demo} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-main)', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-2)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-main)'}>
                    <ExternalLinkIcon size={18} /> Live Demo
                  </a>
                )}
              </div>
            </div>

          </TiltCard>
        </div>

      </div>

      <style>{`
        @media (min-width: 900px) {
          .projects-layout {
            grid-template-columns: 1fr 1.2fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
