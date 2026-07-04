import { useState } from 'react';
import { Database, Code, Layout, Cpu, Terminal, Layers } from 'lucide-react';
import ScrambleText from './ScrambleText';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    { id: 'Overview', icon: <Layers size={18} /> },
    { id: 'AI & LLMs', icon: <Cpu size={18} /> },
    { id: 'Frontend', icon: <Layout size={18} /> },
    { id: 'Backend & APIs', icon: <Terminal size={18} /> },
    { id: 'Databases & Tools', icon: <Database size={18} /> },
    { id: 'Languages', icon: <Code size={18} /> }
  ];

  const allSkills = {
    'AI & LLMs': ['LangChain', 'LlamaIndex', 'FAISS', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'Gemini API', 'RAG Pipelines'],
    'Frontend': ['React.js', 'Vite', 'HTML5 / CSS3', 'JavaScript', 'Tailwind CSS'],
    'Backend & APIs': ['FastAPI', 'Node.js', 'Flask', 'REST APIs', 'WebSockets'],
    'Languages': ['Python', 'TypeScript', 'Java', 'C#', 'SQL'],
    'Databases & Tools': ['PostgreSQL', 'MySQL', 'pgvector', 'Git', 'Docker', 'VS Code']
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'AI & LLMs':
        return (
          <div className="reveal">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>AI Orchestration & RAG Pipelines</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Self-correcting semantic query paths connecting vector indices and LLMs.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="card" style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--accent-2)' }}>1. Knowledge Source</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Loads documentation, manuals, or custom text repositories into the system parser memory.</p>
                <div className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '8px' }}>Engineered stack: PDF Ingestion, Chunking</div>
              </div>
              <div className="card" style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--accent-1)' }}>2. Vector Embedding</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Generates dense, high-dimensional vector representations capturing semantic structure.</p>
                <div className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '8px' }}>Engineered stack: Gemini API, Cosine Vectors</div>
              </div>
              <div className="card" style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--accent-3)' }}>3. Contextual Retrieval & Synthesized QA</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Retrieves top-K relevant text segments and synthesizes a grounded query response backed by cited sources.</p>
                <div className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '8px' }}>Engineered stack: FAISS, LangChain, Gemini 1.5 Pro</div>
              </div>
            </div>
          </div>
        );
      
      case 'Frontend':
        return (
          <div className="reveal">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>Interactive Motion & UX</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Creating tactile animations and fluid interfaces using modern frameworks.</p>
            <div className="card" style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
              <div style={{ 
                width: '100px', height: '100px', 
                background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))', 
                borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(6, 182, 212, 0.4)',
                transition: 'transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }} 
              onMouseDown={e => e.currentTarget.style.transform = 'scale(0.9) rotate(-10deg)'}
              onMouseUp={e => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
              >
                <span style={{ fontWeight: 600, color: 'white' }}>Tap Me</span>
              </div>
              <div className="font-mono" style={{ marginTop: '40px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                {`{ "type": "spring", "stiffness": 400, "damping": 17 }`}
              </div>
            </div>
          </div>
        );

      case 'Backend & APIs':
        return (
          <div className="reveal">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>Backend & API Architecture</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Designing secure, high-performance endpoints and microservices.</p>
            <div className="card" style={{ padding: '24px' }}>
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                 <div style={{ background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px' }}>
                   <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>FASTAPI SECURE ROUTER</div>
                   <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--accent-2)' }}>&lt; 80ms avg</div>
                 </div>
                 <div style={{ background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '8px' }}>
                   <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CACHE RESPONSE</div>
                   <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--accent-1)' }}>2ms latency</div>
                 </div>
               </div>
               <div className="font-mono" style={{ background: '#000', padding: '16px', borderRadius: '8px', color: '#4ade80', fontSize: '0.85rem' }}>
                 <div>$ GET /api/v1/embeddings [200 OK] 76ms</div>
                 <div>$ POST /api/v1/chat [200 OK] 1.2s (LLM Inference)</div>
                 <div>$ GET /api/v1/cache [HIT] 2ms</div>
               </div>
            </div>
          </div>
        );

      case 'Databases & Tools':
        return (
          <div className="reveal">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>Relational & Vector Data Storage</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Designing schemas supporting embeddings search (pgvector) and data normalization.</p>
            <div className="card" style={{ padding: '24px', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '400px' }}>
                <thead>
                  <tr className="font-mono" style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    <th style={{ padding: '12px' }}>column</th>
                    <th style={{ padding: '12px' }}>type</th>
                    <th style={{ padding: '12px' }}>attributes</th>
                  </tr>
                </thead>
                <tbody className="font-mono" style={{ fontSize: '0.85rem' }}>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '12px', color: 'var(--accent-2)' }}>id</td>
                    <td style={{ padding: '12px' }}>uuid</td>
                    <td style={{ padding: '12px', color: 'var(--text-muted)' }}>primary key</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '12px', color: 'var(--accent-2)' }}>embedding</td>
                    <td style={{ padding: '12px' }}>vector(768)</td>
                    <td style={{ padding: '12px', color: 'var(--text-muted)' }}>hnsw index</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '12px', color: 'var(--accent-2)' }}>metadata</td>
                    <td style={{ padding: '12px' }}>jsonb</td>
                    <td style={{ padding: '12px', color: 'var(--text-muted)' }}>nullable</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
        
      case 'Languages':
        return (
          <div className="reveal">
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>Languages & Coding Design</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Writing strongly typed, modular logic across backend, client-side, and database scopes.</p>
            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ background: 'rgba(0,0,0,0.5)', padding: '12px 20px', borderBottom: '1px solid var(--glass-border)', display: 'flex', gap: '8px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></div>
              </div>
              <pre className="font-mono" style={{ padding: '24px', fontSize: '0.9rem', color: '#e2e8f0', overflowX: 'auto', margin: 0 }}>
{`def get_grounded_response(user_query: str) -> dict:
    """
    Retrieves context and generates an LLM response.
    """
    vector = embed_model.embed(user_query)
    context = vector_store.similarity_search(vector, k=3)
    
    prompt = f"Context: {context}\\nQuery: {user_query}"
    response = llm.generate(prompt)
    
    return {"status": 200, "data": response}`}
              </pre>
            </div>
          </div>
        );

      case 'Overview':
      default:
        return (
          <div className="reveal">
            <div className="card" style={{ padding: '24px', marginBottom: '32px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '24px' }}>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI SPECIALIZATION</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '4px' }}>RAG / LLMs</div>
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PRIMARY LANG</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '4px' }}>Python / TS</div>
                </div>
                <div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>BACKEND STANDARD</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)', marginTop: '4px' }}>FastAPI / Node</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {Object.entries(allSkills).map(([category, skills]) => (
                <div key={category}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '12px', color: 'var(--text-main)' }}>{category}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {skills.map(skill => (
                      <span key={skill} className="badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <section id="skills" style={{ position: 'relative' }}>
      <div className="container">
        
        <div style={{ marginBottom: '40px' }}>
          <div className="font-mono text-gradient" style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '12px' }}>
            <ScrambleText text="/ 02 TECHNICAL ARSENAL" speed={30} />
          </div>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.05rem', lineHeight: 1.7 }}>
            A curated catalog mapping my architecture expertise, full-stack workflows, and AI frameworks. Use the sidebar to inspect specific domains.
          </p>
        </div>

        <div className="skills-grid" style={{ display: 'grid', gap: '40px' }}>
          
          {/* Left Sidebar (Filters) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 20px',
                  background: activeTab === tab.id ? 'var(--glass-hover-border)' : 'var(--glass-bg)',
                  border: '1px solid',
                  borderColor: activeTab === tab.id ? 'var(--accent-2)' : 'var(--glass-border)',
                  borderRadius: '12px',
                  color: activeTab === tab.id ? 'var(--text-main)' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backdropFilter: 'blur(10px)',
                  textAlign: 'left',
                  fontWeight: activeTab === tab.id ? 600 : 500
                }}
                onMouseOver={(e) => {
                  if (activeTab !== tab.id) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                }}
                onMouseOut={(e) => {
                  if (activeTab !== tab.id) e.currentTarget.style.borderColor = 'var(--glass-border)';
                }}
              >
                <span style={{ color: activeTab === tab.id ? 'var(--accent-2)' : 'inherit' }}>
                  {tab.icon}
                </span>
                {tab.id}
              </button>
            ))}
          </div>

          {/* Right Viewport (Dynamic Content) */}
          <div style={{ minHeight: '500px' }}>
            {renderContent()}
          </div>

        </div>

      </div>

      <style>{`
        @media (min-width: 768px) {
          .skills-grid {
            grid-template-columns: 250px 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
