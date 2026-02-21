import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  onComplete: () => void;
  seconds?: number;
}

export default function CountdownTimer({ onComplete, seconds = 5 }: CountdownTimerProps) {
  const [count, setCount] = useState(seconds);

  useEffect(() => {
    if (count <= 0) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setCount(count - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer glow ring */}
      <div className="absolute w-64 h-64 rounded-full bg-fire-orange/20 blur-3xl animate-pulse-glow" />
      
      {/* Middle ring */}
      <div className="absolute w-48 h-48 rounded-full border-4 border-fire-orange/30 animate-pulse" />
      
      {/* Inner ring with glow */}
      <div className="absolute w-40 h-40 rounded-full border-4 border-fire-yellow/50 fire-glow-yellow" />
      
      {/* Countdown number */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="text-9xl font-display font-bold fire-text-gradient animate-fire-flicker drop-shadow-[0_0_20px_rgba(255,215,0,0.8)]">
          {count}
        </div>
        <div className="mt-4 text-2xl font-semibold text-fire-yellow uppercase tracking-widest animate-pulse">
          Redirecting...
        </div>
      </div>
      
      {/* Rotating particles effect */}
      <div className="absolute w-56 h-56 animate-spin" style={{ animationDuration: '3s' }}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-fire-orange rounded-full fire-glow"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${i * 45}deg) translateY(-112px)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
