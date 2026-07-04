const Certifications = () => {
  const certifications = [
    { title: "NPTEL - Python for Data Science & Introduction to Machine Learning", year: "2025" },
    { title: "Generative AI & Agentic Architectures: Chatbots, RAG & AI Workflow Automation", org: "Sathyabama Institute", date: "Jul - Aug 2025" },
    { title: "AR/VR Application Development", org: "Beebox Studios Pvt Ltd, IIT Madras Research Park", date: "Feb - Mar 2026" },
  ];

  const achievements = [
    { title: "Certificate of Merit at TECHTRIX 2026", org: "Ratan Tata Innovation Hub, Vijayawada", date: "May 2026" },
    { title: "Completed specialized industry training in AR/VR Application Development", org: "IIT Madras Research Park, Chennai", date: "" }
  ];

  return (
    <section id="certifications">
      <div className="container">
        <h2 className="section-title">Certifications & Achievements<span className="text-copper">.</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          
          <div className="card reveal">
            <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Certifications</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {certifications.map((cert, index) => (
                <div key={index} style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: '16px' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text-main)' }}>{cert.title}</h4>
                  <p className="font-mono" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    {cert.org && <span>{cert.org} • </span>}
                    {cert.date || cert.year}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card reveal" style={{ transitionDelay: '150ms' }}>
            <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Achievements</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {achievements.map((achievement, index) => (
                <div key={index} style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: '16px' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--text-main)' }}>{achievement.title}</h4>
                  {achievement.org && (
                    <p className="font-mono" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                      {achievement.org} {achievement.date && `• ${achievement.date}`}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Certifications;
