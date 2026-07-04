import { useState } from 'react';
import Magnetic from './Magnetic';
import TiltCard from './TiltCard';
const SendIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
);
const MailIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);
const LinkedinIcon = ({ size = 18, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);
const TerminalIcon = ({ size = 14, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
);
const Contact = () => {
  const [formData, setFormData] = useState({
    topic: '',
    challenge: '',
    name: '',
    email: '',
    extra: ''
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="badge" style={{ marginBottom: '24px' }}>04 / contact</div>
          <h2 style={{ fontSize: '3rem', fontWeight: 700, letterSpacing: '-1px', marginBottom: '16px' }}>
            Let's <span className="text-gradient">Build Something</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Whether it's an AI application, open-source pipeline, or a full-stack project — <br/>
            <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>I'd love to collaborate.</span>
          </p>
        </div>

        {/* Layout Grid */}
        <div className="contact-layout" style={{ display: 'grid', gap: '40px', alignItems: 'start' }}>
          
          {/* Left Column: Form */}
          <div className="card reveal" style={{ padding: '40px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '4px' }}>Ingest New Message</h3>
            <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '32px' }}>
              Fill out the variables below to compile data.
            </p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div style={{ position: 'relative' }}>
                <div 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: formData.topic ? 'var(--text-main)' : 'gray', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.95rem' }}
                >
                  {formData.topic || "What brings us together? *"}
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
                
                {isDropdownOpen && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '8px', background: '#0a0a0f', border: '1px solid var(--glass-border)', borderRadius: '8px', zIndex: 50, overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.9)' }}>
                    {['Hiring / Recruitment', 'Freelance Project', 'Open Source Collaboration', 'Just saying hi'].map((option, index) => (
                      <div 
                        key={option}
                        onClick={() => {
                          setFormData({ ...formData, topic: option });
                          setIsDropdownOpen(false);
                        }}
                        style={{ padding: '16px', color: 'var(--text-main)', borderBottom: index === 3 ? 'none' : '1px solid var(--glass-border)', transition: 'background 0.2s' }}
                        onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <textarea 
                name="challenge"
                placeholder="What's the biggest challenge you're trying to solve? *"
                value={formData.challenge}
                onChange={handleChange}
                rows="4"
                style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontFamily: 'inherit', fontSize: '0.95rem', resize: 'none' }}
              ></textarea>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontFamily: 'inherit', fontSize: '0.95rem' }}
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontFamily: 'inherit', fontSize: '0.95rem' }}
                />
              </div>

              <textarea 
                name="extra"
                placeholder="Anything else you'd like to add? (optional)"
                value={formData.extra}
                onChange={handleChange}
                rows="2"
                style={{ width: '100%', padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', fontFamily: 'inherit', fontSize: '0.95rem', resize: 'none' }}
              ></textarea>

              <Magnetic strength={0.2}>
                <button type="button" className="btn-primary" style={{ marginTop: '16px', padding: '18px', width: '100%', fontSize: '1rem', display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <SendIcon size={20} /> COMMIT MESSAGE
                </button>
              </Magnetic>
              
              <div className="font-mono" style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                Row will be pushed to PostgreSQL DB & forwarded to developer mailbox.
              </div>
            </form>
          </div>

          {/* Right Column: Code Previews */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '24px', transitionDelay: '200ms' }}>
            
            {/* JSON Payload Window */}
            <TiltCard className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
                </div>
                <div className="font-mono" style={{ margin: '0 auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  message_payload.json
                </div>
              </div>
              <div style={{ padding: '24px', overflowX: 'auto' }}>
                <pre className="font-mono" style={{ fontSize: '0.85rem', color: '#e2e8f0', margin: 0, lineHeight: 1.6 }}>
                  {`{
  "sender_name": `}<span style={{ color: '#4ade80' }}>"{formData.name || "Your Name"}"</span>{`,
  "sender_email": `}<span style={{ color: '#4ade80' }}>"{formData.email || "your@email.com"}"</span>{`,
  "inbox_routing": `}<span style={{ color: '#4ade80' }}>"{formData.topic || "Not Selected"}"</span>{`,
  "challenges_to_solve": `}<span style={{ color: '#4ade80' }}>"{formData.challenge ? formData.challenge.substring(0, 30) + (formData.challenge.length > 30 ? '...' : '') : "Briefly describe your challenge..."}"</span>{`,
  "message_context": `}<span style={{ color: '#4ade80' }}>"{formData.extra ? "Included" : "Add optional context..."}"</span>{`,
  "embedding_status": `}<span style={{ color: '#eab308' }}>"pending"</span>{`
}`}
                </pre>
              </div>
            </TiltCard>

            {/* SQL Terminal */}
            <TiltCard className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <TerminalIcon size={14} color="var(--text-muted)" />
                  <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '1px' }}>DB COMPILER TERMINAL</span>
                </div>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 10px #22c55e' }}></div>
              </div>
              <div style={{ padding: '24px' }}>
                <pre className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.8 }}>
                  <span style={{ color: '#64748b' }}>-- SQL command preview ready.</span><br/>
                  <span style={{ color: '#38bdf8' }}>INSERT INTO</span> public.portfolio_messages (<br/>
                  &nbsp;&nbsp;name, email, intent, challenge, embedding_1536<br/>
                  ) <span style={{ color: '#38bdf8' }}>VALUES</span> (<br/>
                  &nbsp;&nbsp;<span style={{ color: '#eab308' }}>NULL</span>,<br/>
                  &nbsp;&nbsp;<span style={{ color: '#eab308' }}>NULL</span>,<br/>
                  &nbsp;&nbsp;<span style={{ color: '#4ade80' }}>'general'</span>,<br/>
                  &nbsp;&nbsp;<span style={{ color: '#eab308' }}>NULL</span>,<br/>
                  &nbsp;&nbsp;ARRAY[0.0125, -0.0432, 0.0891, ... (1536d)]<br/>
                  );
                </pre>
              </div>
            </TiltCard>

            {/* Direct Links */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <a href="mailto:bhogeshwarrao35@gmail.com" className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'all 0.2s' }}>
                <MailIcon size={18} color="var(--accent-2)" />
                <span className="font-mono" style={{ fontSize: '0.85rem' }}>Email Me</span>
              </a>
              <a href="https://linkedin.com/in/bhogeswararaot" target="_blank" rel="noopener noreferrer" className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'all 0.2s' }}>
                <LinkedinIcon size={18} color="var(--accent-2)" />
                <span className="font-mono" style={{ fontSize: '0.85rem' }}>LinkedIn</span>
              </a>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @media (min-width: 900px) {
          .contact-layout {
            grid-template-columns: 1.2fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
