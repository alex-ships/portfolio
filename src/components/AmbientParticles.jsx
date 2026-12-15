import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useInView';

/**
 * Ambient background canvas: slow-drifting particles sitting behind page content.
 */
export const AmbientParticles = () => {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(64, Math.max(28, Math.floor((width * height) / 26000)));
    const palette = [
      'rgba(255, 46, 76, 0.38)',
      'rgba(239, 68, 68, 0.25)',
      'rgba(226, 232, 240, 0.22)',
      'rgba(56, 189, 248, 0.22)',
    ];

    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.22 - 0.05,
      radius: Math.random() * 1.6 + 0.7,
      color: palette[idx % palette.length],
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (reducedMotion) drawFrame();
    };

    window.addEventListener('resize', handleResize);
    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="ambient-particles-canvas" aria-hidden="true" />;
};

export default AmbientParticles;
