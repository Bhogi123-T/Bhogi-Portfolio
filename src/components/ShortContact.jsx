import React from 'react';
import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';
import { Mail, ArrowRight, MessageSquare } from 'lucide-react';
import TiltCard from './TiltCard';

const ShortContact = () => {
  return (
    <section style={{ padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background ambient light */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '60vw',
        height: '60vw',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, rgba(0,0,0,0) 70%)',
        zIndex: -1,
        pointerEvents: 'none',
      }}></div>

      <div className="container reveal" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <TiltCard className="card" style={{ padding: '60px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          
          {/* Decorative elements */}
          <div style={{ position: 'absolute', top: -20, left: -20, opacity: 0.1 }}>
            <MessageSquare size={120} />
          </div>

          <div className="font-mono text-gradient" style={{ marginBottom: '16px', fontSize: '0.9rem', fontWeight: 600, position: 'relative', zIndex: 2 }}>
            / 04 LET'S TALK
          </div>
          
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '24px', letterSpacing: '-1px', lineHeight: 1.1, position: 'relative', zIndex: 2 }}>
            Have an idea?<br/>
            <span className="text-magenta" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}>Let's build it.</span>
          </h2>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', lineHeight: 1.8, marginBottom: '48px', maxWidth: '500px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            Whether you have a specific project in mind, want to discuss AI integration, or just want to say hi, my inbox is always open!
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', position: 'relative', zIndex: 2 }}>
            <Magnetic strength={0.3}>
              <Link to="/contact" className="btn-magenta" style={{ textDecoration: 'none' }}>
                Start a Conversation
                <div className="icon-circle">
                  <ArrowRight size={18} />
                </div>
              </Link>
            </Magnetic>
            
            <Magnetic strength={0.2}>
              <a href="mailto:contact@example.com" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '14px 28px', borderRadius: '9999px', fontSize: '1rem', fontWeight: 600 }}>
                <Mail size={18} />
                Email Me
              </a>
            </Magnetic>
          </div>
        </TiltCard>
      </div>
    </section>
  );
};

export default ShortContact;
