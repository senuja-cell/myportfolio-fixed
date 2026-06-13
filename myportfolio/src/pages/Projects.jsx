import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'PROVIDER+',
    subtitle: 'Service Platform App',
    description:
      'A comprehensive event service platform bridging customers and service providers with smart search, geolocation, and Sinhala language support. Features real-time provider matching, review systems, and an AI-assisted recommendation engine.',
    tags: ['React Native', 'Nest.js', 'AI', 'Geolocation'],
  },
  {
    id: 2,
    title: 'Smart Traffic Monitor',
    subtitle: 'Data Analysis Project',
    description:
      'Python-powered traffic flow analysis tool that identifies volume spikes and bottlenecks from sensor data. Generates automated graphical reports with trend detection and peak-hour predictions.',
    tags: ['Python', 'Data Analysis', 'Automation', 'Matplotlib'],
  },
  {
    id: 3,
    title: 'Tic-Tac-Toe',
    subtitle: 'Web Game Application',
    description:
      'A full-featured browser game with robust state management, victory validation, and stalemate detection — built entirely without external frameworks. Supports two-player mode and tracks game history.',
    tags: ['Java', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 4,
    title: 'Zombie Survival',
    subtitle: 'Browser FPS Game',
    description:
      'A tactical first-person zombie survival shooter set in a forest environment. Features wave-based enemy spawning, health and ammo management, hit detection, reload mechanics, and an escalating difficulty system — all built in vanilla HTML5 Canvas.',
    tags: ['HTML5', 'Canvas', 'JavaScript', 'Game Dev'],
  },
  {
    id: 5,
    title: 'Virtual Painter',
    subtitle: 'Computer Vision App',
    description:
      'A real-time hand-tracking paint application using Python, OpenCV, and MediaPipe. Point your index finger to draw, lift two fingers to switch colors mid-air, and use both hands simultaneously for complex sketches — no mouse or touch needed.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
  },
];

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

function FoldingHand({ step }) {
  const images = ['/hand1.png', '/hand2.png', '/hand3.png', '/hand4.png', '/hand5.png'];
  const src = images[Math.min(Math.max(step - 1, 0), images.length - 1)];

  return (
    <img
      src={src}
      alt=""
      style={{
        width: '100%',
        maxWidth: '320px',
        height: 'auto',
        display: 'block',
        filter: 'sepia(1) saturate(2) hue-rotate(-10deg) brightness(1.15)',
      }}
    />
  );
}

export default function Projects() {
  const canvasRef     = useRef(null);
  const snowRef       = useRef(SNOW.map(p => ({ ...p })));
  const [index, setIndex]         = useState(0);
  const [direction, setDirection] = useState(1);
  const [scrolled, setScrolled]   = useState(false); // hides scroll hint after first nav
  const isAnimating   = useRef(false);
  const touchStartY   = useRef(null);

  const navigate = useCallback((dir) => {
    if (isAnimating.current) return;
    const next = index + dir;
    if (next < 0 || next >= projects.length) return;
    isAnimating.current = true;
    setDirection(dir);
    setIndex(next);
    setScrolled(true); // hide scroll hint on first interaction
    setTimeout(() => { isAnimating.current = false; }, 600);
  }, [index]);

  // mouse wheel
  useEffect(() => {
    const onWheel = (e) => {
      e.preventDefault();
      if (e.deltaY > 0) navigate(1);
      else navigate(-1);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [navigate]);

  // touch swipe
  useEffect(() => {
    const onTouchStart = (e) => { touchStartY.current = e.touches[0].clientY; };
    const onTouchEnd   = (e) => {
      if (touchStartY.current === null) return;
      const diff = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 40) navigate(diff > 0 ? 1 : -1);
      touchStartY.current = null;
    };
    window.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchend', onTouchEnd);
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [navigate]);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowDown') navigate(1);
      if (e.key === 'ArrowUp')   navigate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  // snow canvas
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

  const project = projects[index];

  const variants = {
    enter:  (dir) => ({ opacity: 0, y: dir > 0 ?  70 : -70 }),
    center: ()    => ({ opacity: 1, y: 0 }),
    exit:   (dir) => ({ opacity: 0, y: dir > 0 ? -70 :  70 }),
  };

  return (
    <main style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 60% 40%, #1e1510 0%, #110d08 50%, #080604 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Inter:wght@400;500;600;700&display=swap');

        @keyframes sparkle {
          0%,100% { opacity:0; transform:scale(0.5); }
          50%      { opacity:1; transform:scale(1); }
        }

        .tag-pill {
          background: rgba(255,185,50,0.08);
          border: 1px solid rgba(255,185,50,0.22);
          color: rgba(255,205,85,0.75);
          border-radius: 20px;
          padding: 4px 12px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
        }

        .dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          border: 1px solid rgba(255,185,50,0.4);
          background: transparent;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .dot.active {
          background: rgba(255,200,80,0.85);
          transform: scale(1.4);
        }
        .dot:hover:not(.active) {
          background: rgba(255,185,50,0.3);
        }

        @keyframes scrollBounce {
          0%,100% { transform: translateY(-5px); opacity: 0; }
          30%,70% { opacity: 1; }
          100%     { transform: translateY(5px); opacity: 0; }
        }
        .scroll-dot { animation: scrollBounce 1.6s ease-in-out infinite; }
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

      {/* Dot nav — right side */}
      <div style={{
        position: 'fixed', right: '2rem', top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', gap: '10px',
        zIndex: 10,
      }}>
        {projects.map((_, i) => (
          <div
            key={i}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => {
              if (i === index) return;
              setDirection(i > index ? 1 : -1);
              setIndex(i);
              setScrolled(true);
            }}
          />
        ))}
      </div>

      {/* Scroll hint — bottom right, same as About page */}
      <div style={{
        position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 50,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        opacity: scrolled ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: 'none',
      }}>
        <span style={{
          fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.16em',
          textTransform: 'uppercase', color: 'rgba(255,200,80,0.4)',
        }}>
          Scroll
        </span>
        <div style={{
          width: '44px', height: '44px', borderRadius: '50%',
          background: 'rgba(255,185,50,0.06)',
          border: '1px solid rgba(255,185,50,0.18)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: '18px', height: '28px', borderRadius: '9px',
            border: '1.5px solid rgba(255,200,80,0.38)',
            display: 'flex', alignItems: 'flex-start',
            justifyContent: 'center', paddingTop: '4px',
          }}>
            <div className="scroll-dot" style={{
              width: '3.5px', height: '3.5px', borderRadius: '50%',
              background: 'rgba(255,200,80,0.75)',
            }} />
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div style={{
        position: 'relative', zIndex: 2, maxWidth: '1100px', margin: '0 auto',
        padding: '6rem 2rem',
        display: 'flex', alignItems: 'center', flexWrap: 'wrap',
        gap: '3rem', minHeight: '100vh',
      }}>

        {/* Hand — static, no animation */}
        <div style={{ flex: '1 1 280px', display: 'flex', justifyContent: 'center' }}>
          <FoldingHand step={index + 1} />
        </div>

        {/* Content — slides in/out */}
        <div style={{ flex: '1 1 420px', minWidth: '280px' }}>
          <span style={{
            fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.18em',
            textTransform: 'uppercase', color: 'rgba(255,185,60,0.55)',
            display: 'block', marginBottom: '0.6rem',
          }}>
            Project {index + 1} of {projects.length}
          </span>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={project.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <h1 style={{
                fontFamily: "'Special Elite', serif",
                fontSize: 'clamp(2.4rem,6vw,4.2rem)',
                fontWeight: 900, lineHeight: 1.05,
                color: 'rgba(255,240,210,0.96)',
                margin: 0, marginBottom: '0.3rem',
              }}>
                {project.title}
              </h1>
              <p style={{
                fontSize: '0.82rem', color: 'rgba(255,185,60,0.55)',
                margin: 0, marginBottom: '1.2rem', fontWeight: 600,
                letterSpacing: '0.08em', textTransform: 'uppercase',
              }}>
                {project.subtitle}
              </p>
              <p style={{
                fontSize: '0.95rem', lineHeight: 1.8,
                color: 'rgba(255,220,160,0.62)',
                margin: 0, marginBottom: '1.4rem', maxWidth: '480px',
              }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.tags.map(tag => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}