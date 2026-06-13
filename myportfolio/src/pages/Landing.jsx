import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const SNOW = Array.from({ length: 110 }, () => ({
  x: Math.random(), y: Math.random(),
  r: 0.4 + Math.random() * 1.0,
  speedX: (Math.random() - 0.5) * 0.00008,
  speedY: 0.00004 + Math.random() * 0.00010,
  opacity: 0.15 + Math.random() * 0.35,
}));

const SPARKLES = [
  { top: '8%',  right: '12%', size: 3,   delay: '0s'   },
  { top: '22%', right: '6%',  size: 2,   delay: '0.4s' },
  { top: '68%', right: '18%', size: 2.5, delay: '0.8s' },
  { top: '15%', left:  '8%',  size: 2,   delay: '1.2s' },
  { top: '75%', left:  '5%',  size: 3,   delay: '1.6s' },
  { top: '40%', left:  '3%',  size: 2,   delay: '0.6s' },
  { top: '55%', right: '4%',  size: 2.5, delay: '1.0s' },
];

export default function Landing() {
  const navigate  = useNavigate();
  const canvasRef = useRef(null);
  const snowRef   = useRef(SNOW.map(p => ({ ...p })));
  const [brainHover, setBrainHover] = useState(false);
  const [handHover,  setHandHover]  = useState(false);

  // Snow canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = canvas.offsetWidth  * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);
    function draw() {
      const W = canvas.offsetWidth, H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);
      snowRef.current.forEach(p => {
        p.x += p.speedX; p.y += p.speedY;
        if (p.y > 1.01) p.y = -0.01;
        if (p.x > 1.01) p.x = -0.01;
        if (p.x < -0.01) p.x = 1.01;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <main style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 60% 40%, #1e1510 0%, #110d08 50%, #080604 100%)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Inter:wght@400;500;600;700&family=Orbitron:wght@700;900&display=swap');

        @keyframes sparkle {
          0%,100% { opacity:0; transform:scale(0.5); }
          50%      { opacity:1; transform:scale(1); }
        }

        .brain-hand-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(1.5rem, 5vw, 50rem);
        }

        .img-box {
          position: relative;
          width: 100%;
          max-width: 500px;
          cursor: pointer;
          transition: transform 0.35s ease;
        }
        .img-box:hover {
          transform: scale(1.03);
        }

        .img-box img {
          width: 100%;
          height: auto;
          display: block;
          mix-blend-mode: lighten;
          filter: sepia(1) saturate(2) hue-rotate(-10deg) brightness(1.15);
          transition: opacity 0.35s ease, filter 0.35s ease;
        }

        .img-base {
          position: relative;
          z-index: 1;
        }
        .img-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          opacity: 0;
        }

        .img-box:hover .img-base {
          opacity: 0;
        }
        .img-box:hover .img-overlay {
          opacity: 1;
          filter: sepia(1) saturate(2.4) hue-rotate(-10deg) brightness(1.4);
        }

        .watermark-text {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Orbitron', monospace;
          font-weight: 900;
          font-size: clamp(4rem, 16vw, 14rem);
          color: rgba(255,185,50,0.03);
          white-space: nowrap;
          pointer-events: none;
          z-index: 1;
          user-select: none;
        }

        /* Tooltip label that appears on hover */
        .img-label {
          position: absolute;
          bottom: -2rem;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,185,50,0.5);
          white-space: nowrap;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 3;
        }
        .img-box:hover .img-label {
          opacity: 1;
        }
      `}</style>

      {/* Snow canvas */}
      <canvas ref={canvasRef} style={{
        position: 'fixed', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Background watermark */}
      <div className="watermark-text">PROJECTS</div>

      {/* Sparkles */}
      {SPARKLES.map((d, i) => (
        <div key={i} style={{
          position: 'fixed', top: d.top, right: d.right, left: d.left,
          width: d.size + 'px', height: d.size + 'px', borderRadius: '50%',
          background: 'rgba(255,200,80,0.45)',
          boxShadow: '0 0 6px 2px rgba(255,180,40,0.4)',
          animation: `sparkle ${3 + i * 0.7}s ease-in-out infinite ${d.delay}`,
          pointerEvents: 'none', zIndex: 1,
        }} />
      ))}

      {/* Center content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <div className="brain-hand-wrap">

          {/* Brain → navigates to Core Info */}
          <div
            className="img-box"
            onClick={() => navigate('/core')}
            onMouseEnter={() => setBrainHover(true)}
            onMouseLeave={() => setBrainHover(false)}
          >
            <img className="img-base"    src="/brain.png"         alt="Brain" />
            <img className="img-overlay" src="/brain-overlay.png" alt="Core"  />
            <span className="img-label">Core Info</span>
          </div>

          {/* Hand → navigates to Projects */}
          <div
            className="img-box"
            onClick={() => navigate('/projects/view')}
            onMouseEnter={() => setHandHover(true)}
            onMouseLeave={() => setHandHover(false)}
          >
            <img className="img-base"    src="/hand.png"         alt="Hand" />
            <img className="img-overlay" src="/hand-overlay.png" alt="Work" />
            <span className="img-label">Projects</span>
          </div>

        </div>
      </motion.div>
    </main>
  );
}
