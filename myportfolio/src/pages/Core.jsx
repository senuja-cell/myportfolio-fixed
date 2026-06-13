import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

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

export default function Core() {
  const canvasRef = useRef(null);
  const snowRef   = useRef(SNOW.map(p => ({ ...p })));
  const navigate  = useNavigate();

  // Snow canvas — identical to Projects/Landing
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
      fontFamily: "'Inter', -apple-system, sans-serif",
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap');

        @keyframes sparkle {
          0%,100% { opacity:0; transform:scale(0.5); }
          50%      { opacity:1; transform:scale(1); }
        }

        @keyframes orbitSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        @keyframes orbitSpinR {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }

        .orbit-ring-slow {
          transform-origin: 148px 155px;
          animation: orbitSpin 18s linear infinite;
        }

        .orbit-ring-med {
          transform-origin: 148px 155px;
          animation: orbitSpinR 12s linear infinite;
        }

        .social-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,185,50,0.38);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
          color: rgba(255,185,50,0.7);
          text-decoration: none;
        }
        .social-btn:hover {
          background: rgba(255,185,50,0.12);
          border-color: rgba(255,185,50,0.7);
        }
        .social-btn svg {
          width: 14px;
          height: 14px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .close-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,185,50,0.35);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: rgba(255,185,50,0.6);
          font-size: 14px;
          transition: background 0.2s, border-color 0.2s;
          margin-bottom: 0.6rem;
        }
        .close-btn:hover {
          background: rgba(255,185,50,0.1);
          border-color: rgba(255,185,50,0.6);
        }
      `}</style>

      {/* Snow canvas */}
      <canvas ref={canvasRef} style={{
        position: 'fixed', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }} />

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

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        style={{
          position: 'relative', zIndex: 2,
          maxWidth: '1100px', width: '100%',
          margin: '0 auto',
          padding: '4rem 2rem',
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '3rem',
          minHeight: '100vh',
        }}
      >
        {/* Left — orbital SVG diagram */}
        <div style={{ flex: '1 1 280px', display: 'flex', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 296 310"
            width="320"
            height="336"
            xmlns="http://www.w3.org/2000/svg"
            style={{ overflow: 'visible' }}
          >
            <defs>
              <pattern id="cDots" patternUnits="userSpaceOnUse" width="8" height="8">
                <circle cx="2" cy="2" r="0.9" fill="rgba(255,185,50,0.28)" />
              </pattern>
              <radialGradient id="cGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="rgba(255,185,50,0.2)" />
                <stop offset="100%" stopColor="rgba(255,185,50,0)" />
              </radialGradient>
            </defs>

            {/* Dot-fill outer ring */}
            <circle cx="148" cy="155" r="118" fill="url(#cDots)" opacity="0.75" />
            <circle cx="148" cy="155" r="118" fill="none" stroke="rgba(255,185,50,0.15)" strokeWidth="1.2" />

            {/* Slow-spinning mid ring with gap */}
            <g className="orbit-ring-slow">
              <path
                d="M148,65 A90,90 0 1,1 147.9,65"
                fill="none"
                stroke="rgba(255,185,50,0.22)"
                strokeWidth="1"
                strokeDasharray="520 40"
              />
            </g>

            {/* Reverse-spinning inner ring */}
            <g className="orbit-ring-med">
              <circle cx="148" cy="155" r="62" fill="none" stroke="rgba(255,185,50,0.2)" strokeWidth="1" strokeDasharray="280 20" />
            </g>

            {/* Core circle with glow */}
            <circle cx="148" cy="155" r="42" fill="url(#cGlow)" stroke="rgba(255,185,50,0.45)" strokeWidth="1.5" />

            {/* Core cross lines */}
            <line x1="148" y1="113" x2="148" y2="197" stroke="rgba(255,185,50,0.28)" strokeWidth="1" />
            <line x1="106" y1="155" x2="190" y2="155" stroke="rgba(255,185,50,0.28)" strokeWidth="1" />
            <line x1="118" y1="125" x2="178" y2="185" stroke="rgba(255,185,50,0.28)" strokeWidth="1" />
            <line x1="178" y1="125" x2="118" y2="185" stroke="rgba(255,185,50,0.28)" strokeWidth="1" />

            {/* Core nested triangles */}
            <polygon points="148,129 170,168 126,168" fill="none" stroke="rgba(255,185,50,0.8)"  strokeWidth="1.8" />
            <polygon points="148,138 163,162 133,162" fill="none" stroke="rgba(255,185,50,0.55)" strokeWidth="1.2" />
            <polygon points="148,144 159,160 137,160" fill="none" stroke="rgba(255,185,50,0.38)" strokeWidth="1" />
            <polygon points="148,148 155,158 141,158" fill="none" stroke="rgba(255,185,50,0.25)" strokeWidth="0.8" />

            {/* Satellite circles — top, right, bottom, left */}
            {[
              { cx: 148, cy: 37  },
              { cx: 266, cy: 155 },
              { cx: 148, cy: 273 },
              { cx: 30,  cy: 155 },
            ].map((pos, i) => (
              <g key={i}>
                <circle cx={pos.cx} cy={pos.cy} r="24" fill="rgba(255,185,50,0.04)" stroke="rgba(255,185,50,0.5)" strokeWidth="1.5" />
                {/* inner ring */}
                <circle cx={pos.cx} cy={pos.cy} r="16" fill="none" stroke="rgba(255,185,50,0.2)" strokeWidth="0.8" />
                {/* triangle icon */}
                <polygon
                  points={`${pos.cx},${pos.cy - 10} ${pos.cx + 9},${pos.cy + 5} ${pos.cx - 9},${pos.cy + 5}`}
                  fill="none"
                  stroke="rgba(255,185,50,0.85)"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Right — text content */}
        <div style={{ flex: '1 1 380px', minWidth: '260px' }}>

          {/* Close / back button */}
          <button
            className="close-btn"
            onClick={() => navigate('/')}
            aria-label="Go back"
          >
            ✕
          </button>

          {/* Section label — same style as "Project 1 of 5" */}
          <span style={{
            fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.18em',
            textTransform: 'uppercase', color: 'rgba(255,185,60,0.55)',
            display: 'block', marginBottom: '0.5rem',
          }}>
            About Me
          </span>

          {/* Title — Special Elite, same as project titles */}
          <h1 style={{
            fontFamily: "'Special Elite', serif",
            fontSize: 'clamp(2.6rem, 6vw, 4.4rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            color: 'rgba(255,240,210,0.96)',
            margin: 0,
            marginBottom: '1.2rem',
            letterSpacing: '0.02em',
          }}>
            CORE INFO
          </h1>

          {/* Body text — same muted amber as project descriptions */}
          <p style={{
            fontSize: '0.95rem',
            lineHeight: 1.8,
            color: 'rgba(255,220,160,0.65)',
            margin: 0,
            marginBottom: '1.8rem',
            maxWidth: '460px',
          }}>
            I am passionate about building intuitive mobile experiences, and in a
            digital-first world, I believe bridging clean UI design with robust
            backend logic is essential. So, I specialize in a multi-disciplined
            approach to full-stack development, incorporating modern cross-platform
            frameworks, scalable architecture, and intelligent AI integrations.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {/* Facebook */}
            <a href="#" className="social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            {/* Twitter / X */}
            <a href="#" className="social-btn" aria-label="Twitter">
              <svg viewBox="0 0 24 24">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="social-btn" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
