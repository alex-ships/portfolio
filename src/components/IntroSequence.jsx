import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useInView';

/**
 * Intro sequence: dots scatter across a dark screen and gather toward the center,
 * then fade out to reveal the oversized "PORTFOLIO" title wipe in the Hero.
 */
export const IntroSequence = ({ isActive, onComplete }) => {
  const canvasRef = useRef(null);
  const [fadingOut, setFadingOut] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isActive) return;

    if (reducedMotion) {
      onComplete();
      return;
    }

    setFadingOut(false);
    const canvas = canvasRef.current;
    if (!canvas) {
      onComplete();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onComplete();
      return;
    }

    let animationId = 0;
    let finished = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const cx = width / 2;
    const cy = height / 2;

    const dotCount = 110;
    const dots = Array.from({ length: dotCount }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const dist = (0.28 + Math.random() * 0.58) * Math.max(width, height) * 0.65;
      const startX = cx + Math.cos(angle) * dist;
      const startY = cy + Math.sin(angle) * dist;
      const isCrimson = i % 3 !== 0;
      const isBlue = i % 11 === 0;
      return {
        startX,
        startY,
        x: startX,
        y: startY,
        size: isCrimson ? Math.random() * 2.2 + 1.4 : Math.random() * 1.6 + 1,
        color: isBlue ? '#38bdf8' : isCrimson ? '#ff2e4c' : '#f1f5f9',
        delay: Math.random() * 0.14,
      };
    });

    const startTime = performance.now();
    const gatherDuration = 1150;
    const fadeStart = 1220;
    const totalDuration = 1620;
    let didFade = false;

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const render = (now) => {
      if (finished) return;
      const elapsed = now - startTime;

      ctx.clearRect(0, 0, width, height);

      // Subtle center core glow as dots converge
      const globalProgress = Math.min(1, elapsed / gatherDuration);
      if (globalProgress > 0.45) {
        const glowAlpha = Math.sin(((globalProgress - 0.45) / 0.55) * Math.PI) * 0.45;
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 110);
        grad.addColorStop(0, `rgba(255, 46, 76, ${glowAlpha})`);
        grad.addColorStop(1, 'rgba(255, 46, 76, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 110, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const d of dots) {
        const localT = Math.max(0, Math.min(1, (elapsed - d.delay * 1000) / (gatherDuration - d.delay * 700)));
        const eased = easeInOutCubic(localT);
        const prevX = d.x;
        const prevY = d.y;
        d.x = d.startX + (cx - d.startX) * eased;
        d.y = d.startY + (cy - d.startY) * eased;

        // Motion trail toward center
        if (localT > 0.05 && localT < 0.98) {
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(d.x, d.y);
          ctx.strokeStyle = d.color;
          ctx.globalAlpha = 0.28;
          ctx.lineWidth = d.size * 0.85;
          ctx.stroke();
        }

        ctx.globalAlpha = 1 - Math.max(0, (localT - 0.88) / 0.12) * 0.4;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (elapsed >= fadeStart && !didFade) {
        didFade = true;
        setFadingOut(true);
      }

      if (elapsed >= totalDuration) {
        finished = true;
        onComplete();
        return;
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finished = true;
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      finished = true;
      window.removeEventListener('keydown', handleKeyDown);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [isActive, onComplete, reducedMotion]);

  if (!isActive || reducedMotion) return null;

  return (
    <div
      className={`intro-overlay ${fadingOut ? 'is-fading' : ''}`}
      role="presentation"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="intro-canvas" />
      <div className="intro-hud">
        <span className="intro-status-dot" />
        <span className="intro-status-text">INITIALIZING // NODE.CONVERGENCE</span>
      </div>
      <button type="button" className="intro-skip-btn" onClick={onComplete}>
        SKIP [ESC]
      </button>
    </div>
  );
};

export default IntroSequence;
