import React, { useEffect, useRef } from 'react';

interface CyberpunkBackgroundProps {
  variant?: 'grid' | 'matrix' | 'circuit' | 'city';
  intensity?: 'low' | 'medium' | 'high';
  animated?: boolean;
}

const CyberpunkBackground: React.FC<CyberpunkBackgroundProps> = ({
  variant = 'grid',
  intensity = 'medium',
  animated = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!animated || variant !== 'matrix') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix rain effect
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(0);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff88';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 50);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [animated, variant]);

  const getOpacity = () => {
    switch (intensity) {
      case 'low': return 'opacity-20';
      case 'medium': return 'opacity-30';
      case 'high': return 'opacity-50';
      default: return 'opacity-30';
    }
  };

  const getBackgroundClass = () => {
    switch (variant) {
      case 'grid':
        return `cyber-grid ${getOpacity()}`;
      case 'circuit':
        return `cyber-circuit ${getOpacity()}`;
      case 'city':
        return `bg-gradient-to-b from-purple-900 via-blue-900 to-black ${getOpacity()}`;
      case 'matrix':
        return 'bg-black';
      default:
        return `cyber-grid ${getOpacity()}`;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {variant === 'matrix' ? (
        <canvas
          ref={canvasRef}
          className={`w-full h-full ${getOpacity()}`}
        />
      ) : (
        <div className={`w-full h-full ${getBackgroundClass()}`} />
      )}
      
      {/* Additional overlay effects */}
      {variant === 'city' && (
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
      )}
      
      {animated && variant !== 'matrix' && (
        <div className="absolute inset-0">
          {/* Floating particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CyberpunkBackground;
