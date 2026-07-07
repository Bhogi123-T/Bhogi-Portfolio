const About = () => {
  return (
    <section id="about">
      <div className="container">
        
        {/* Split Layout Container */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }} className="about-grid">
          
          {/* Left Column (Narrative & Experience) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }} className="reveal">
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="font-mono text-gradient" style={{ fontSize: '0.9rem', fontWeight: 600 }}>/ 01 THE PROFILE & NARRATIVE</div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-1px' }}>
                Engineering at the intersection of intelligent pipelines and secure backend layers.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.8 }}>
                I am a final-year Computer Science student specializing in Artificial Intelligence at SIST, Chennai. I focus on the application layer of LLMs — creating grounded RAG architectures, prompt optimization systems, and secure full-stack database integrations. I build software that bridges complex backend systems with highly visible, responsive user interfaces.
              </p>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <h3 className="font-serif text-gradient" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Project-Based Certifications</h3>
              
              <div style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: '20px', marginLeft: '10px' }}>
                <div style={{ position: 'relative', marginBottom: '32px' }}>
                  <div style={{ position: 'absolute', left: '-25px', top: '5px', width: '9px', height: '9px', borderRadius: '50%', background: 'var(--accent-2)' }}></div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)' }}>AR/VR Development Project Certificate</h4>
                  <div className="font-mono" style={{ color: 'var(--accent-1)', fontSize: '0.85rem', marginTop: '4px', marginBottom: '12px' }}>Feb 2026 - Mar 2026 • Beebox Studios, IIT Madras</div>
                  <ul style={{ color: 'var(--text-muted)', fontSize: '0.95rem', paddingLeft: '20px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li>Built immersive 3D interactive AR/VR environments using AR/VR frameworks and 3D spatial design.</li>
                    <li>Gained hands-on exposure to AR/VR application development workflows and spatial design tools.</li>
                  </ul>
                </div>

                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-25px', top: '5px', width: '9px', height: '9px', borderRadius: '50%', background: 'var(--text-muted)' }}></div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)' }}>Java Developer Project Certificate</h4>
                  <div className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px', marginBottom: '12px' }}>Past • Team Project</div>
                  <ul style={{ color: 'var(--text-muted)', fontSize: '0.95rem', paddingLeft: '20px', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li>Engineered a multi-module CRM in Java / JDBC covering lead tracking, contacts, and pipeline workflows.</li>
                    <li>Designed and normalized MySQL relational schemas; restructured joins across 5+ entity relations.</li>
                    <li>Implemented full CRUD backend logic with validation across all user-facing modules.</li>
                  </ul>
                </div>
              </div>
            </div>
            
          </div>

          {/* Right Column (Sidebar Panel) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="reveal" style={{ transitionDelay: '150ms' }}>
            
            {/* Quick Stats Grid */}
            <div className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>HANDLE</div>
                  <div style={{ fontWeight: 500 }}>Bhogi.T</div>
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>FOCUS</div>
                  <div style={{ fontWeight: 500 }}>AI App Engineering & Web Backends</div>
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>STATUS</div>
                  <div style={{ fontWeight: 500 }}>Final-year CSE (AI)</div>
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>LOCATION</div>
                  <div style={{ fontWeight: 500 }}>Chennai, Tamil Nadu, India</div>
                </div>
              </div>
            </div>

            {/* Academic Standing */}
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>8.4 CGPA / Sathyabama University</h3>
              <p className="font-mono text-gradient" style={{ fontSize: '0.85rem', marginBottom: '16px' }}>B.E. Computer Science — AI Specialization</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
                Pursuing specialization courses in Neural Networks, Natural Language Processing, and Relational Database Systems. Developed practical knowledge of vectorized data structures and custom prompt boundary systems.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <span className="badge">Deep Learning</span>
                <span className="badge">LLM Architectures</span>
                <span className="badge">Database Systems</span>
                <span className="badge">RAG Pipelines</span>
              </div>
            </div>

            {/* Milestones */}
            <div className="card" style={{ padding: '24px' }}>
              <h3 className="font-serif text-gradient" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Academic Milestones</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderLeft: '1px solid var(--glass-border)', paddingLeft: '16px' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-20px', top: '6px', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent-2)' }}></div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>2023 – 2027: B.E CSE (AI)</h4>
                  <div className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>Sathyabama University • CGPA: 8.4</div>
                </div>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-20px', top: '6px', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--text-muted)' }}></div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>2021 – 2023: HSC</h4>
                  <div className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>Sri Chaitanya Junior College • 83%</div>
                </div>
                <div style={{ position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-20px', top: '6px', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--text-muted)' }}></div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>2021: SSLC</h4>
                  <div className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>KommaReddy High School • 96%</div>
                </div>
              </div>
            </div>

          </div>
          
        </div>
      </div>
      
      {/* Adding a CSS tweak for desktop layout */}
      <style>{`
        @media (min-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr 350px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
