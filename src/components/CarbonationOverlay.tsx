import React from 'react';

const CarbonationOverlay: React.FC = () => {
  const bubbles = [...Array(30)].map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 2 + Math.random() * 6,
    duration: 5 + Math.random() * 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble bg-white/20"
          style={{
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            '--duration': `${b.duration}s`,
            '--delay': `${b.delay}s`,
          } as any}
        />
      ))}
    </div>
  );
};

export default CarbonationOverlay;
