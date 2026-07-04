import { useState, useEffect, useRef } from 'react';

const CHARS = '!<>-_\\\\/[]{}—=+*^?#________';

export default function ScrambleText({ text, speed = 40, delay = 0 }) {
  const [displayText, setDisplayText] = useState(text);
  const [hasRun, setHasRun] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun) {
          scramble();
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasRun]);

  const scramble = () => {
    setHasRun(true);
    let iteration = 0;
    setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split('')
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          setDisplayText(text);
        }

        iteration += 1 / 3;
      }, speed);
    }, delay);
  };

  return <span ref={ref} onMouseEnter={() => { if (hasRun) scramble(); }} style={{ display: 'inline-block' }}>{displayText}</span>;
}
