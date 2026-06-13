import { useState, useRef, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/senuja-ranmith-047a05369/',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/senuja-cell',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
];

const SNOW = Array.from({ length: 110 }, () => ({
  x: Math.random(), y: Math.random(),
  r: 0.4 + Math.random() * 1.0,
  speedX: (Math.random() - 0.5) * 0.00008,
  speedY: 0.00004 + Math.random() * 0.00010,
  opacity: 0.15 + Math.random() * 0.35,
}));

// ── Pendant Bulbs ──
function PendantBulbs({ activated }) {
  const bulbs = [
    { x: '32%', cordHeight: 140, bobDelay: '0s',   bobDuration: '2.8s' },
    { x: '50%', cordHeight: 150, bobDelay: '0.9s',  bobDuration: '3.2s' },
    { x: '68%', cordHeight: 130, bobDelay: '0.45s', bobDuration: '3.0s' },
  ];

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      overflow: 'hidden',
      zIndex: 16,
      pointerEvents: 'none',
    }}>
      {bulbs.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            left: b.x,
            transform: `translateX(-50%) translateY(${activated ? '-130%' : '0%'})`,
            transition: `transform 2.0s cubic-bezier(0.65, 0, 0.25, 1) ${i * 0.08}s`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Cord */}
          <div style={{
            width: '2px',
            height: `${b.cordHeight}px`,
            background: 'linear-gradient(to bottom, rgba(210,165,50,0.9), rgba(185,140,30,0.7))',
            borderRadius: '1px',
          }} />
          {/* Bulb socket */}
          <div style={{
            width: '10px',
            height: '7px',
            background: 'linear-gradient(to bottom, #b8942a, #9a7a22)',
            borderRadius: '3px 3px 0 0',
            marginBottom: '-1px',
          }} />
          {/* Bulb glow + sphere */}
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 38% 35%, #fffde0 0%, #ffe97a 28%, #ffcc33 55%, #e8a010 80%, #c47a00 100%)',
              boxShadow: `
                0 0 8px 4px rgba(255,220,60,0.55),
                0 0 22px 10px rgba(255,180,20,0.30),
                0 0 45px 18px rgba(255,140,0,0.15)
              `,
              animation: `bulbBob${i} ${b.bobDuration} ease-in-out infinite ${b.bobDelay}`,
            }}
          />
          {/* Floor glow */}
          <div style={{
            width: '48px',
            height: '16px',
            marginTop: '8px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 50% 0%, rgba(255,200,50,0.18), transparent 70%)',
            pointerEvents: 'none',
          }} />
        </div>
      ))}
    </div>
  );
}

// ── Slat Visor Shutter — vertical planks, slides DOWN + rotates 90° ──
function SlatVisor({ open }) {
  const SLAT_COUNT = 18;
  const slats = Array.from({ length: SLAT_COUNT });

  return (
    <div style={{
      position: 'absolute', inset: 0,
      borderRadius: '50%',
      overflow: 'hidden',
      zIndex: 15,
      pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        overflow: 'hidden',
        // Slide DOWN (positive Y) + rotate 90° simultaneously
        transform: open
          ? 'translateY(105%) rotate(90deg)'
          : 'translateY(0%) rotate(0deg)',
        transition: 'transform 2.2s cubic-bezier(0.65, 0, 0.25, 1)',
        transformOrigin: 'center center',
        background: 'transparent',
      }}>
        {/* Vertical plank panel — flexDirection row = vertical planks */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'row',
          zIndex: 1,
        }}>
          {slats.map((_, i) => (
            <div key={i} style={{
              flex: 1,
              background: i % 2 === 0
                ? 'linear-gradient(180deg, #bf6d30 0%, #d4823f 18%, #c97535 45%, #bf6d30 72%, #b5632a 100%)'
                : 'linear-gradient(180deg, #a85a25 0%, #bf6d30 22%, #ca7a3a 50%, #bf6d30 78%, #a85a25 100%)',
              borderRight: `1.5px solid rgba(0,0,0,${i % 3 === 0 ? 0.22 : 0.12})`,
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Vertical wood grain lines */}
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `repeating-linear-gradient(
                  180deg,
                  transparent 0px,
                  transparent ${5 + (i % 4) * 3}px,
                  rgba(0,0,0,0.045) ${5 + (i % 4) * 3}px,
                  rgba(0,0,0,0.045) ${6 + (i % 4) * 3}px
                )`,
              }} />
              {/* Left highlight */}
              <div style={{
                position: 'absolute', top: 0, left: 0, bottom: 0, width: '28%',
                background: 'linear-gradient(to right, rgba(255,255,255,0.11), transparent)',
              }} />
              {/* Right shadow */}
              <div style={{
                position: 'absolute', top: 0, right: 0, bottom: 0, width: '22%',
                background: 'linear-gradient(to left, rgba(0,0,0,0.13), transparent)',
              }} />
              {/* Subtle knot / variation on some planks */}
              {i % 5 === 2 && (
                <div style={{
                  position: 'absolute',
                  top: `${30 + (i * 13) % 40}%`,
                  left: '15%', right: '15%',
                  height: '3px',
                  background: 'rgba(120,60,10,0.12)',
                  borderRadius: '2px',
                  filter: 'blur(1px)',
                }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const videoRef  = useRef(null);
  const canvasRef = useRef(null);
  const snowRef   = useRef(SNOW.map(p => ({ ...p })));
  const [playing,   setPlaying]   = useState(false);
  const [muted,     setMuted]     = useState(false);
  const [activated, setActivated] = useState(false);
  const [scrolled,  setScrolled]  = useState(false);

  useEffect(() => {
    let touchStartY = 0;

    const triggerOpen = () => {
      setActivated(prev => {
        if (!prev) {
          setScrolled(true);
          const v = videoRef.current;
          if (v && v.paused) {
            v.play().then(() => setPlaying(true)).catch(() => {
              setMuted(true);
              v.muted = true;
              v.play().then(() => setPlaying(true)).catch(() => {});
            });
          }
          return true;
        }
        return prev;
      });
    };

    const triggerClose = () => {
      setActivated(prev => {
        if (prev) {
          const v = videoRef.current;
          if (v && !v.paused) {
            v.pause();
            setPlaying(false);
          }
          return false;
        }
        return prev;
      });
    };

    const handleWheel = (e) => {
      if (e.deltaY > 0) triggerOpen();
      else if (e.deltaY < 0) triggerClose();
    };

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!touchStartY) return;
      const diff = touchStartY - e.touches[0].clientY;
      if (diff > 20) triggerOpen();
      else if (diff < -20) triggerClose();
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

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

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  const toggleMute = () => {
    setMuted(prev => {
      if (videoRef.current) videoRef.current.muted = !prev;
      return !prev;
    });
  };

  return (
    <main style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 60% 40%, #1e1510 0%, #110d08 50%, #080604 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', position: 'relative', overflow: 'hidden',
      fontFamily: "'Inter', -apple-system, sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Inter:wght@400;500;600;700&display=swap');

        @keyframes bulbBob0 {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(5px); }
        }
        @keyframes bulbBob1 {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(6px); }
        }
        @keyframes bulbBob2 {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(4px); }
        }

        @keyframes ringPulse {
          0%,100% { box-shadow: 0 0 60px 20px rgba(255,170,40,0.55), 0 0 120px 40px rgba(255,150,20,0.28), 0 0 200px 70px rgba(255,130,0,0.12); }
          50%      { box-shadow: 0 0 70px 28px rgba(255,180,60,0.65), 0 0 140px 55px rgba(255,160,30,0.35), 0 0 220px 90px rgba(255,140,10,0.16); }
        }
        .ring-glow { animation: ringPulse 3.5s ease-in-out infinite; }

        @keyframes grainShift {
          0%  { background-position:0% 0%; }    12% { background-position:-5% -8%; }
          25% { background-position:-12% 6%; }  37% { background-position:8% -20%; }
          50% { background-position:-6% 22%; }  62% { background-position:-14% 9%; }
          75% { background-position:13% 4%; }   87% { background-position:2% 30%; }
          100%{ background-position:0% 0%; }
        }
        .film-grain {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.45'/%3E%3C/svg%3E");
          background-size: 160px 160px;
          animation: grainShift 0.55s steps(1) infinite;
        }

        @keyframes scrollBounce {
          0%,100% { transform:translateY(-5px); opacity:0; }
          30%,70% { opacity:1; }
          100%     { transform:translateY(5px); opacity:0; }
        }
        .scroll-dot { animation: scrollBounce 1.6s ease-in-out infinite; }

        .ctrl-pill { cursor:pointer; user-select:none; transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.15s; }
        .ctrl-pill:hover { background: rgba(255,190,60,0.22) !important; border-color: rgba(255,180,50,0.6) !important; color: rgba(255,210,90,0.95) !important; transform: translateY(-1px); }

        .link-btn { transition: transform 0.18s, background 0.18s, box-shadow 0.18s; }
        .link-btn:hover { transform: translateY(-2px) scale(1.12) !important; background: rgba(255,245,220,0.96) !important; box-shadow: 0 6px 20px rgba(180,120,20,0.35) !important; }

        @keyframes sparkle { 0%,100% { opacity:0; transform:scale(0.5); } 50% { opacity:1; transform:scale(1); } }
      `}</style>

      <canvas ref={canvasRef} style={{ position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />

      {[
        { top:'8%',  right:'12%', size:3 },
        { top:'22%', right:'6%',  size:2 },
        { top:'68%', right:'18%', size:2.5 },
        { top:'15%', left:'8%',   size:2 },
        { top:'75%', left:'5%',   size:3 },
      ].map((d, i) => (
        <div key={i} style={{
          position:'fixed', top:d.top, right:d.right, left:d.left,
          width:d.size+'px', height:d.size+'px', borderRadius:'50%',
          background:'rgba(255,200,80,0.45)',
          boxShadow:'0 0 6px 2px rgba(255,180,40,0.4)',
          animation:`sparkle ${3 + i * 0.7}s ease-in-out infinite ${i * 0.4}s`,
          pointerEvents:'none', zIndex:1,
        }} />
      ))}

      <div style={{
        display:'flex', alignItems:'center', gap:'clamp(2rem,5vw,6rem)',
        flexWrap:'wrap', justifyContent:'center',
        maxWidth:'1100px', width:'100%',
        position:'relative', zIndex:2,
      }}>

        {/* ── LEFT: Bio Card ── */}
        <motion.div
          initial={{ opacity:0, x:-28 }}
          animate={{ opacity:1, x:0 }}
          transition={{ duration:0.85, delay:0.3, ease:[0.23,1,0.32,1] }}
          style={{ flex:'0 0 auto', width:'min(500px,90vw)', position:'relative', left:'-150px' }}
        >
          <div style={{
            background:'rgba(30,22,12,0.72)',
            backdropFilter:'blur(24px) saturate(1.4)',
            WebkitBackdropFilter:'blur(24px) saturate(1.4)',
            borderRadius:'20px', padding:'2.2rem 2.4rem 2rem',
            border:'1px solid rgba(255,185,50,0.18)',
            boxShadow:'0 8px 48px rgba(0,0,0,0.55), 0 1px 0 rgba(255,200,80,0.12) inset',
            position:'relative', overflow:'hidden',
          }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:'60px', background:'linear-gradient(to bottom,rgba(255,200,80,0.06),transparent)', borderRadius:'20px 20px 0 0', pointerEvents:'none' }} />
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.4rem', position:'relative' }}>
              <span style={{ fontSize:'0.75rem', fontWeight:600, letterSpacing:'0.16em', textTransform:'uppercase', color:'rgba(255,185,60,0.65)' }}>About</span>
              <div style={{ display:'flex', gap:'8px', alignItems:'center' }}>
                {SOCIAL_LINKS.map(link => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" title={link.label}
                    className="link-btn"
                    style={{ display:'flex', alignItems:'center', justifyContent:'center', width:'34px', height:'34px', borderRadius:'50%', background:'rgba(255,185,50,0.10)', border:'1px solid rgba(255,185,50,0.25)', color:'rgba(255,200,80,0.8)', textDecoration:'none' }}>
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
            <h2 style={{ fontFamily:"'Special Elite', serif", fontSize:'clamp(2.2rem,5vw,3rem)', fontWeight:900, color:'rgba(255,240,210,0.96)', lineHeight:1.1, marginBottom:'1.1rem', position:'relative' }}>Hello!</h2>
            <p style={{ fontSize:'0.9rem', lineHeight:1.78, color:'rgba(255,225,170,0.75)', marginBottom:'0.85rem', position:'relative' }}>
              Hi, I'm <strong style={{ color:'rgba(255,240,200,0.95)', fontWeight:700 }}>Senuja Ranmith</strong> — a Computer Science undergraduate at IIT&nbsp;/ University of Westminster, based in Matara, Sri Lanka.
            </p>
            <p style={{ fontSize:'0.9rem', lineHeight:1.78, color:'rgba(255,220,160,0.65)', marginBottom:'0.85rem', position:'relative' }}>
              I love building software that actually solves problems. Whether it's a mobile platform, a data tool, or a fun web project, I care about clean code, thoughtful design, and the impact the final product makes.
            </p>
            <p style={{ fontSize:'0.9rem', lineHeight:1.78, color:'rgba(255,220,160,0.65)', marginBottom:'1.5rem', position:'relative' }}>
              I'm currently in my 2nd year and actively seeking a Software Engineering internship to grow in a real-world environment.
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:'5px', color:'rgba(255,185,50,0.6)', fontSize:'0.82rem', fontWeight:500 }}>
              <MapPin size={14} />
              <span>Matara, Sri Lanka</span>
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT: Portal ── */}
        <motion.div
          initial={{ opacity:0, scale:0.9 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ duration:1, delay:0.15, ease:[0.23,1,0.32,1] }}
          style={{ flex:'0 0 auto', display:'flex', flexDirection:'column', alignItems:'center', gap:'20px', marginTop:'30px' }}
        >
          <div style={{
            position:'relative',
            width:'min(480px,86vw)',
            height:'min(480px,86vw)',
          }}>
            <div style={{ position:'absolute', inset:0, borderRadius:'50%', border:'3px solid rgba(255,175,40,0.25)', zIndex:1 }} />

            <div className={activated ? 'ring-glow' : ''} style={{
              position:'absolute', inset:0, borderRadius:'50%',
              border:'3px solid transparent', background:'transparent', zIndex:2,
              transition:'box-shadow 1.2s ease',
              boxShadow: activated
                ? '0 0 60px 20px rgba(255,170,40,0.55), 0 0 120px 40px rgba(255,150,20,0.28), 0 0 200px 70px rgba(255,130,0,0.12)'
                : 'none',
            }} />

            {activated && [
              { angle:'-45deg', opacity:0.9 },
              { angle:'90deg',  opacity:0.6 },
              { angle:'200deg', opacity:0.75 },
            ].map((arc, i) => (
              <div key={i} style={{
                position:'absolute', inset:'-3px', borderRadius:'50%',
                border:'3px solid transparent',
                borderTop:`3px solid rgba(255,${200 + i*10},${60 + i*15},${arc.opacity})`,
                transform:`rotate(${arc.angle})`, filter:'blur(1px)',
                zIndex:3, pointerEvents:'none',
              }} />
            ))}

            <div style={{
              position:'absolute', inset:'4px', borderRadius:'50%',
              overflow:'hidden', background:'#080604', zIndex:4,
            }}>
              <video
                ref={videoRef}
                src="/0607.mp4"
                loop playsInline muted={muted}
                style={{
                  position:'absolute', inset:0,
                  width:'100%', height:'100%', objectFit:'cover', display:'block',
                  filter:'sepia(0.18) contrast(1.05) brightness(0.88) saturate(0.85)',
                  zIndex:5,
                }}
              />
              <div className="film-grain" style={{ position:'absolute', inset:0, zIndex:6, opacity:0.12, mixBlendMode:'overlay', pointerEvents:'none' }} />
              <div style={{ position:'absolute', inset:0, zIndex:7, background:'radial-gradient(ellipse at 50% 50%,transparent 48%,rgba(0,0,0,0.72) 100%)', pointerEvents:'none' }} />

              <PendantBulbs activated={activated} />
              <SlatVisor open={activated} />
            </div>
          </div>

          <div style={{
            display:'flex', gap:'8px',
            background:'rgba(18,14,8,0.75)', backdropFilter:'blur(16px)',
            WebkitBackdropFilter:'blur(16px)',
            border:'1px solid rgba(255,175,40,0.18)',
            borderRadius:'40px', padding:'6px',
          }}>
            <button onClick={togglePlay} className="ctrl-pill" style={{
              background:'rgba(255,175,40,0.08)', border:'1px solid rgba(255,170,40,0.22)',
              borderRadius:'32px', padding:'8px 20px',
              fontFamily:'monospace', fontSize:'11px', letterSpacing:'0.1em',
              color:'rgba(255,195,65,0.55)',
              display:'flex', alignItems:'center', gap:'7px', cursor:'pointer',
            }}>
              {playing
                ? <><svg width="11" height="11" viewBox="0 0 10 10" fill="currentColor"><rect x="1" y="1" width="3" height="8"/><rect x="6" y="1" width="3" height="8"/></svg> PAUSE</>
                : <><svg width="11" height="11" viewBox="0 0 10 10" fill="currentColor"><polygon points="1,0 10,5 1,10"/></svg> PLAY</>
              }
            </button>
            <button onClick={toggleMute} className="ctrl-pill" style={{
              background:'rgba(255,175,40,0.08)', border:'1px solid rgba(255,170,40,0.22)',
              borderRadius:'32px', padding:'8px 20px',
              fontFamily:'monospace', fontSize:'11px', letterSpacing:'0.1em',
              color:'rgba(255,195,65,0.55)',
              display:'flex', alignItems:'center', gap:'7px', cursor:'pointer',
            }}>
              {muted
                ? <><svg width="13" height="11" viewBox="0 0 13 11" fill="currentColor"><path d="M0 3.5v4h3l4 3.5V0L3 3.5H0zM11 5.5c0-1.4-.8-2.6-2-3.2v6.4c1.2-.6 2-1.8 2-3.2z" opacity="0.4"/><line x1="8" y1="2" x2="13" y2="9" stroke="currentColor" strokeWidth="1.5"/></svg> MUTE</>
                : <><svg width="13" height="11" viewBox="0 0 13 11" fill="currentColor"><path d="M0 3.5v4h3l4 3.5V0L3 3.5H0zM11 5.5c0-1.4-.8-2.6-2-3.2v6.4c1.2-.6 2-1.8 2-3.2z"/></svg> VOL</>
              }
            </button>
          </div>
        </motion.div>
      </div>

      <div style={{
        position:'fixed', bottom:'2rem', right:'2rem', zIndex:50,
        display:'flex', flexDirection:'column', alignItems:'center', gap:'8px',
        opacity: scrolled ? 0 : 1, transition:'opacity 0.6s ease', pointerEvents:'none',
      }}>
        <span style={{ fontSize:'0.6rem', fontWeight:600, letterSpacing:'0.16em', textTransform:'uppercase', color:'rgba(255,200,80,0.4)' }}>Scroll</span>
        <div style={{ width:'44px', height:'44px', borderRadius:'50%', background:'rgba(255,185,50,0.06)', border:'1px solid rgba(255,185,50,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <div style={{ width:'18px', height:'28px', borderRadius:'9px', border:'1.5px solid rgba(255,200,80,0.38)', display:'flex', alignItems:'flex-start', justifyContent:'center', paddingTop:'4px' }}>
            <div className="scroll-dot" style={{ width:'3.5px', height:'3.5px', borderRadius:'50%', background:'rgba(255,200,80,0.75)' }} />
          </div>
        </div>
      </div>
    </main>
  );
}
