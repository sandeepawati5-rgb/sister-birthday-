
import React, { useEffect, useState } from 'react';

const FloatingHearts: React.FC = () => {
  const [particles, setParticles] = useState<{ id: number; left: string; size: string; delay: string; duration: string; content: string }[]>([]);

  useEffect(() => {
    const icons = ['💖', '✨', '🌸', '🤍', '💗', '⭐'];
    const newParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 20 + 10}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 10 + 10}s`,
      content: icons[Math.floor(Math.random() * icons.length)],
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            fontSize: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          {p.content}
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
