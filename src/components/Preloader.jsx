import { useEffect, useState } from 'react';

export default function Preloader() {
  const [percent, setPercent] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [text, setText] = useState('SYSTEM.BOOT // MOUNTING DB');
  
  useEffect(() => {
    let current = 0;
    const texts = [
      'SYSTEM.BOOT // MOUNTING DB',
      'COMPILING VECTOR EMBEDDINGS...',
      'INJECTING DEPENDENCIES...',
      'ESTABLISHING CONNECTION...',
      'READY.'
    ];

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 1;
      
      if (current > 20) setText(texts[1]);
      if (current > 50) setText(texts[2]);
      if (current > 80) setText(texts[3]);

      if (current >= 100) {
        current = 100;
        setText(texts[4]);
        clearInterval(interval);
        setTimeout(() => setIsLoading(false), 600); // pause at 100%
      }
      setPercent(current);
    }, 120);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div
      style={{
        position: 'fixed',
        top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: '#030305',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        transform: isLoading ? 'translateY(0)' : 'translateY(-100vh)',
        transition: 'transform 1s cubic-bezier(0.77, 0, 0.175, 1)',
        pointerEvents: isLoading ? 'all' : 'none'
      }}
    >
      <div className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '24px', opacity: 0.7 }}>
        {text}
      </div>
      <div className="font-mono" style={{ fontSize: '4rem', fontWeight: 800, color: '#fff', letterSpacing: '-2px' }}>
        {percent}%
      </div>
      <div style={{ width: '250px', height: '2px', background: 'rgba(255,255,255,0.1)', marginTop: '24px', overflow: 'hidden' }}>
        <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent-1), var(--accent-2))', width: `${percent}%`, transition: 'width 0.1s linear' }} />
      </div>
    </div>
  );
}
