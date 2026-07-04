import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" style={{ 
      padding: '80px 0 40px', 
      marginTop: '60px',
      borderTop: '1px solid var(--glass-border)',
      background: 'var(--bg-surface)'
    }}>
      <div className="container reveal" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        textAlign: 'center'
      }}>
        
        <h2 className="font-serif" style={{ fontSize: '2.5rem', fontWeight: 400 }}>Let's Connect<span className="text-copper">.</span></h2>
        
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', marginBottom: '16px', lineHeight: 1.7 }}>
          I'm currently looking for new opportunities in AI/ML and full-stack development. 
          Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <a href="mailto:bhogeswararaothirumalasetti@gmail.com" className="btn btn-primary" style={{ marginBottom: '40px' }}>
          Say Hello &rarr;
        </a>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-muted)',
          fontSize: '0.9rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} className="font-mono">
            Built with <Heart size={14} fill="var(--accent-copper)" color="var(--accent-copper)" /> by Bhogeswara Rao
          </div>
          <div className="font-mono" style={{ fontSize: '0.8rem' }}>© {new Date().getFullYear()} All rights reserved.</div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
