import React from 'react';
import TiltCard from './TiltCard';

const ServicesSummary = () => {
  return (
    <section style={{ padding: '60px 0 120px 0' }}>
      <div className="container">
        
        {/* Logo Ticker */}
        <div style={{ textAlign: 'center', marginBottom: '100px' }}>
          <p className="font-mono" style={{ fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '32px' }}>
            Trusted by industry leaders
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', opacity: 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '1.2rem' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '4px solid currentColor' }}></div> OCTOPUS
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '1.2rem', fontFamily: 'serif' }}>
              dulalix
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '1.2rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 22h20L12 2z"/></svg> Poppers
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '1px' }}>
              MAYABI
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '1.2rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg> Pritom
            </div>
          </div>
        </div>

        {/* Services */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 600, marginBottom: '16px' }}>
            Services <span className="text-magenta">I believe in</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Hi I'm Bhogeswara, a developer based in Chennai. I create user-friendly interfaces and robust systems for fast-growing startups.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {/* Card 1 */}
          <TiltCard className="card reveal" style={{ padding: '40px 32px' }}>
            <div style={{ marginBottom: '32px' }}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="8" fill="#a855f7" />
                <circle cx="12" cy="20" r="4" stroke="white" strokeWidth="2" />
                <circle cx="28" cy="20" r="4" stroke="white" strokeWidth="2" />
              </svg>
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '16px' }}>Website Design</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
              Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy.
            </p>
          </TiltCard>

          {/* Card 2 */}
          <TiltCard className="card reveal" style={{ padding: '40px 32px', transitionDelay: '100ms' }}>
            <div style={{ marginBottom: '32px' }}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="12" stroke="#ec4899" strokeWidth="2" />
                <circle cx="20" cy="20" r="4" fill="#a855f7" />
              </svg>
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '16px' }}>AI Integration</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
              Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy.
            </p>
          </TiltCard>

          {/* Card 3 */}
          <TiltCard className="card reveal" style={{ padding: '40px 32px', transitionDelay: '200ms' }}>
            <div style={{ marginBottom: '32px' }}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="4" fill="#a855f7" />
                <circle cx="24" cy="24" r="4" stroke="white" strokeWidth="2" />
                <path d="M16 16L24 24" stroke="#ec4899" strokeWidth="2" />
              </svg>
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '16px' }}>Web Development</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
              Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy.
            </p>
          </TiltCard>
        </div>

      </div>
    </section>
  );
};

export default ServicesSummary;
