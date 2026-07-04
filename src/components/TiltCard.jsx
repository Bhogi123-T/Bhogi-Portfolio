import { useRef, useState } from 'react';

export default function TiltCard({ children, className = '', style = {} }) {
  const ref = useRef(null);
  const [styleParams, setStyleParams] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const maxRotate = 4; // subtle tilt
    
    const rotateX = ((y - centerY) / centerY) * -maxRotate;
    const rotateY = ((x - centerX) / centerX) * maxRotate;
    
    setStyleParams({ rotateX, rotateY, scale: 1.01 });
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setStyleParams({ rotateX: 0, rotateY: 0, scale: 1 });
    setIsHovering(false);
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: `perspective(1000px) rotateX(${styleParams.rotateX}deg) rotateY(${styleParams.rotateY}deg) scale(${styleParams.scale})`,
        transition: isHovering 
          ? 'transform 0.1s linear, box-shadow 0.4s ease' 
          : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      <div style={{ transform: isHovering ? 'translateZ(20px)' : 'translateZ(0px)', transition: 'transform 0.3s ease' }}>
        {children}
      </div>
    </div>
  );
}
