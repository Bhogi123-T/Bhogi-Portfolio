import React from 'react';

export default function InfiniteMarquee({ text = "AI ENGINEER — FULL STACK DEVELOPER — LLM ARCHITECT — ", speed = 25 }) {
  return (
    <div className="marquee-container" style={{ '--speed': `${speed}s` }}>
      <div className="marquee-content">
        <span className="marquee-text">{text.repeat(5)}</span>
        <span className="marquee-text">{text.repeat(5)}</span>
      </div>
    </div>
  );
}
