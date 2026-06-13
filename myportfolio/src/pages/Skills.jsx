import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import OrbitalSkills from '@/components/OrbitalSkills';

const SKILLS = ['Java', 'Python', 'TypeScript', 'HTML', 'React Native', 'JavaScript', 'MongoDB', 'SQL'];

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

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const canvasRef = useRef(null);
  const snowRef   = useRef(SNOW.map(p => ({ ...p })));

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
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Inter:wght@400;500;600;700&display=swap');

        @keyframes sparkle {
          0%,100% { opacity:0; transform:scale(0.5); }
          50%      { opacity:1; transform:scale(1); }
        }
      `}</style>

      {/* Snow canvas */}
      <canvas ref={canvasRef} style={{
        position: 'fixed', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Sparkle dots */}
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

      <section style={{ height: '100vh', position: 'relative', overflow: 'hidden', zIndex: 2 }}>

        {/* Orbital canvas */}
        <OrbitalSkills activePlanet={hoveredSkill} />

        {/* Skill pills bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            padding: '1.1rem 1.5rem',
            paddingBottom: '1.4rem',
            background: 'rgba(18,14,8,0.78)',
            backdropFilter: 'blur(20px) saturate(1.4)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
            borderTop: '1px solid rgba(255,185,50,0.12)',
            boxShadow: '0 -1px 0 rgba(255,200,80,0.06) inset',
          }}
        >
          {SKILLS.map((skill) => (
            <div
              key={skill}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                background: hoveredSkill === skill
                  ? 'rgba(255,185,50,0.14)'
                  : 'rgba(255,185,50,0.06)',
                border: hoveredSkill === skill
                  ? '1px solid rgba(255,185,50,0.50)'
                  : '1px solid rgba(255,185,50,0.18)',
                borderRadius: '24px',
                padding: '0.6rem 1.55rem',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '0.82rem',
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                color: hoveredSkill === skill
                  ? 'rgba(255,210,90,0.95)'
                  : 'rgba(255,200,80,0.55)',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
                cursor: 'default',
                boxShadow: hoveredSkill === skill
                  ? '0 0 16px 2px rgba(255,170,30,0.12)'
                  : 'none',
              }}
            >
              {skill}
            </div>
          ))}
        </motion.div>

      </section>
    </main>
  );
}