import { useEffect, useRef } from 'react';

const ORBIT_DATA = [
  { r: 55,  planets: [{ label: 'Java',          size: 6,  angle: 0.4, speed: 0.50 }] },
  { r: 95,  planets: [{ label: 'Python',        size: 10, angle: 2.2, speed: 0.38 }] },
  { r: 140, planets: [{ label: 'TypeScript',    size: 7,  angle: 1.0, speed: 0.27 }] },
  { r: 190, planets: [{ label: 'HTML',          size: 9,  angle: 3.5, speed: 0.20 }] },
  { r: 245, planets: [{ label: 'React Native',  size: 8,  angle: 1.9, speed: 0.14 }] },
  { r: 305, planets: [{ label: 'JavaScript',    size: 10, angle: 4.2, speed: 0.10 }] },
  { r: 365, planets: [{ label: 'MongoDB',       size: 9,  angle: 0.8, speed: 0.07 }] },
  { r: 425, planets: [{ label: 'SQL',           size: 11,  angle: 2.8, speed: 0.05 }] },
];

const TILT        = 0.32;
const PIN_ANIM_MS = 320;

function drawMapPin(ctx, cx, cy, label, planetR, s, progress) {
  const ease    = 1 - Math.pow(1 - progress, 3);
  const offsetY = (1 - ease) * -24 * s;

  const fontSize = Math.max(8, 10 * s);
  ctx.font = `700 ${fontSize}px 'Inter', sans-serif`;
  const textW  = ctx.measureText(label.toUpperCase()).width;
  const padX   = 14 * s;
  const padY   = 9 * s;
  const bW     = textW + padX * 2;
  const bH     = fontSize + padY * 2;
  const radius = bH / 2;
  const tailH  = 10 * s;
  const tailW  = 8 * s;

  const bx = cx - bW / 2;
  const by = cy - planetR - tailH - bH - 6 * s + offsetY;

  ctx.save();
  ctx.globalAlpha   = ease;
  ctx.shadowColor   = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur    = 10 * s;
  ctx.shadowOffsetY = 3 * s;

  // Speech bubble body
  ctx.beginPath();
  ctx.moveTo(bx + radius, by);
  ctx.lineTo(bx + bW - radius, by);
  ctx.quadraticCurveTo(bx + bW, by, bx + bW, by + radius);
  ctx.lineTo(bx + bW, by + bH - radius);
  ctx.quadraticCurveTo(bx + bW, by + bH, bx + bW - radius, by + bH);
  ctx.lineTo(cx + tailW + 2 * s, by + bH);
  ctx.lineTo(cx - tailW * 0.3, cy - planetR - 3 * s + offsetY);
  ctx.lineTo(cx - tailW, by + bH);
  ctx.lineTo(bx + radius, by + bH);
  ctx.quadraticCurveTo(bx, by + bH, bx, by + bH - radius);
  ctx.lineTo(bx, by + radius);
  ctx.quadraticCurveTo(bx, by, bx + radius, by);
  ctx.closePath();

  // Amber gradient fill
  const grad = ctx.createLinearGradient(bx, by, bx, by + bH + tailH);
  grad.addColorStop(0,   '#FFD060');
  grad.addColorStop(0.5, '#FFB830');
  grad.addColorStop(1,   '#C47A00');
  ctx.fillStyle = grad;
  ctx.fill();

  // Border
  ctx.shadowBlur    = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle   = 'rgba(255,240,160,0.50)';
  ctx.lineWidth     = 1.2 * s;
  ctx.stroke();

  // Label — fully clear shadow before drawing text
  ctx.shadowColor   = 'transparent';
  ctx.shadowBlur    = 0;
  ctx.shadowOffsetY = 0;
  ctx.font          = `700 ${fontSize}px 'Inter', sans-serif`;
  ctx.fillStyle     = '#1a0e00';
  ctx.textAlign     = 'center';
  ctx.textBaseline  = 'middle';
  ctx.fillText(label.toUpperCase(), cx, by + bH / 2);

  ctx.restore();
}

export default function OrbitalSkills({ activePlanet = null }) {
  const canvasRef       = useRef(null);
  const mouseRef        = useRef({ x: -9999, y: -9999 });
  const pinTimers       = useRef({});
  const activePlanetRef = useRef(activePlanet);
  useEffect(() => { activePlanetRef.current = activePlanet; }, [activePlanet]);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel  = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@600;700&family=Orbitron:wght@700&display=swap';
    document.head.appendChild(link);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf, lastT = 0;

    const state = ORBIT_DATA.map(o => ({
      r:       o.r,
      planets: o.planets.map(p => ({ ...p })),
    }));

    function resize() {
      const dpr     = window.devicePixelRatio || 1;
      canvas.width  = canvas.offsetWidth  * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = e => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => { mouseRef.current = { x: -9999, y: -9999 }; };
    canvas.addEventListener('mousemove',  onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    function sunGrad(x, y, r) {
      const g = ctx.createRadialGradient(x - r * 0.28, y - r * 0.28, r * 0.08, x, y, r);
      g.addColorStop(0,    '#fff9d0');
      g.addColorStop(0.30, '#ffe266');
      g.addColorStop(0.65, '#f08010');
      g.addColorStop(1,    '#7a3000');
      return g;
    }

    function sphereGrad(x, y, r) {
      const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.38, r * 0.03, x, y, r);
      g.addColorStop(0,    '#ffffff');
      g.addColorStop(0.35, '#d8d5d0');
      g.addColorStop(0.70, '#a8a5a0');
      g.addColorStop(1,    '#686560');
      return g;
    }

    function draw(ts) {
      const dt = Math.min((ts - lastT) / 1000, 0.05);
      lastT = ts;

      const W  = canvas.offsetWidth;
      const H  = canvas.offsetHeight;
      const s  = Math.min(W, H * 2.2) / 980;
      const cx = W / 2;
      const cy = H / 2;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.clearRect(0, 0, W, H);

      // Watermark
      const fs = Math.max(48, W * 0.12);
      ctx.font         = `900 ${fs}px 'Orbitron', monospace`;
      ctx.fillStyle    = 'rgba(255,185,50,0.03)';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SKILLS', cx, cy);

      // Orbit rings
      state.forEach((orbit, i) => {
        const orR     = orbit.r * s;
        const opacity = 0.07 + i * 0.015;
        ctx.beginPath();
        ctx.ellipse(cx, cy, orR, orR * TILT, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,185,50,${opacity})`;
        ctx.lineWidth   = 0.7;
        ctx.stroke();
      });

      // Sun glow
      const sunR  = 14 * s;
      const glow1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, sunR * 2.8);
      glow1.addColorStop(0,   'rgba(255,220,80,0.35)');
      glow1.addColorStop(0.5, 'rgba(255,160,30,0.12)');
      glow1.addColorStop(1,   'rgba(255,100,0,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, sunR * 2.8, 0, Math.PI * 2);
      ctx.fillStyle = glow1;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad(cx, cy, sunR);
      ctx.fill();

      // Planets
      const drawables = [];
      state.forEach(orbit => {
        orbit.planets.forEach(p => {
          const orR   = orbit.r * s;
          const px    = cx + orR * Math.cos(p.angle);
          const py    = cy + orR * TILT * Math.sin(p.angle);
          const depth = Math.sin(p.angle);
          const dist  = Math.hypot(mx - px, my - py);
          const hovered = dist <= p.size * s * 4 || activePlanetRef.current === p.label;

          const key = p.label;
          if (hovered) {
            if (!pinTimers.current[key]) pinTimers.current[key] = ts;
          } else {
            delete pinTimers.current[key];
          }

          const pinProgress = hovered
            ? Math.min(1, (ts - (pinTimers.current[key] || ts)) / PIN_ANIM_MS)
            : 0;

          if (!hovered) p.angle += p.speed * dt;
          drawables.push({ depth, x: px, y: py, r: p.size * s, label: p.label, hovered, pinProgress, s });
        });
      });

      drawables.sort((a, b) => a.depth - b.depth);

      drawables.forEach(d => {
        const { x, y, r, label, hovered, pinProgress, s } = d;

        if (hovered) {
          const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3.5);
          glow.addColorStop(0,   'rgba(255,185,50,0.22)');
          glow.addColorStop(0.5, 'rgba(255,155,20,0.08)');
          glow.addColorStop(1,   'rgba(255,120,0,0)');
          ctx.beginPath();
          ctx.arc(x, y, r * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = sphereGrad(x, y, r);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.strokeStyle = hovered
          ? 'rgba(255,200,80,0.45)'
          : 'rgba(255,255,255,0.10)';
        ctx.lineWidth   = hovered ? 1.2 : 0.6;
        ctx.stroke();

        if (hovered && pinProgress > 0) {
          drawMapPin(ctx, x, y, label, r, s, pinProgress);
        }
      });

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove',  onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      document.head.removeChild(link);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        display: 'block', cursor: 'default',
      }}
    />
  );
}