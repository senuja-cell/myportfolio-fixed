import { useEffect, useRef } from 'react';

const SNOW = Array.from({ length: 110 }, () => ({
  x: Math.random(), y: Math.random(),
  r: 0.4 + Math.random() * 1.0,
  speedX: (Math.random() - 0.5) * 0.00008,
  speedY: 0.00004 + Math.random() * 0.00010,
  opacity: 0.15 + Math.random() * 0.35,
}));

const SPARKLES = Array.from({ length: 7 }, (_, i) => ({
  x: 0.05 + Math.random() * 0.9,
  y: 0.05 + Math.random() * 0.85,
  phase: i * 0.9,
  period: 2.5 + Math.random() * 2.0,
  r: 1.2 + Math.random() * 1.4,
}));

export default function HeroSection() {
  const canvasRef = useRef(null);
  const snowRef = useRef(SNOW.map(p => ({ ...p })));

  const avatarRef          = useRef(null);
  const headMasterGroupRef = useRef(null);
  const faceGroupRef       = useRef(null);
  const eyesGroupRef       = useRef(null);
  const earsLRef           = useRef(null);
  const earsRRef           = useRef(null);
  const eyebrowLRef        = useRef(null);
  const eyebrowRRef        = useRef(null);

  const COLOR_SKIN  = "#E3B678";
  const COLOR_LINES = "#d69537";
  const COLOR_SHIRT = "#000000";
  const COLOR_DARK  = "#1e1410";
  const COLOR_HAIR  = "#000000";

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

    function draw(ts) {
      const W = canvas.offsetWidth, H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      const bg = ctx.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
      bg.addColorStop(0, '#1e1510');
      bg.addColorStop(0.5, '#110d08');
      bg.addColorStop(1, '#080604');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      snowRef.current.forEach(p => {
        p.x += p.speedX; p.y += p.speedY;
        if (p.y > 1.01) p.y = -0.01;
        if (p.x > 1.01) p.x = -0.01;
        if (p.x < -0.01) p.x = 1.01;
        ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`; ctx.fill();
      });

      SPARKLES.forEach(sp => {
        const a = 0.25 + 0.55 * Math.abs(Math.sin((ts * .001 / sp.period) + sp.phase));
        ctx.beginPath(); ctx.arc(sp.x * W, sp.y * H, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,200,80,${a})`;
        ctx.shadowColor = 'rgba(255,180,40,0.5)'; ctx.shadowBlur = 6;
        ctx.fill(); ctx.shadowBlur = 0;
      });

      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    const target = {
      headX: 0, headY: 0, rot: 0,
      eyeX: 0,  eyeY: 0,
      earL: 0,  earR: 0,
      ebLY: 0, ebRY: 0,
      ebLRot: 0, ebRRot: 0,
    };
    const current = { ...target };
    const EASE = 0.08;

    const onMouseMove = (e) => {
      const screenW = window.innerWidth;
      const screenH = window.innerHeight;

      const deltaX     = (e.clientX - screenW / 2) / (screenW / 2);
      const deltaY     = (e.clientY - screenH / 2) / (screenH / 2);
      const lookLimitX = Math.max(-1, Math.min(1, (e.clientX - screenW / 2) / (screenW / 4)));
      const lookLimitY = Math.max(-1, Math.min(1, (e.clientY - screenH / 2) / (screenH / 4)));

      target.headX = 7  * lookLimitX;
      target.headY = lookLimitY < 0 ? 4 * lookLimitY : 9 * lookLimitY;
      target.rot   = lookLimitX * lookLimitY * 3.5;
      target.eyeX  = 8  * deltaX;
      target.eyeY  = 6  * deltaY;
      target.earL  = lookLimitX < 0 ? 2 * lookLimitX : -2 * lookLimitX;
      target.earR  = lookLimitX < 0 ? -2 * lookLimitX : 2 * lookLimitX;

      const ebBase   = -9 * lookLimitY;
      const ebLExtra = lookLimitX > 0 ?  3 * lookLimitX : 0;
      const ebRExtra = lookLimitX < 0 ? -3 * lookLimitX : 0;

      target.ebLY   = ebBase + ebLExtra;
      target.ebRY   = ebBase + ebRExtra;
      target.ebLRot =  lookLimitY * 6;
      target.ebRRot = -lookLimitY * 6;
    };

    window.addEventListener('mousemove', onMouseMove);

    let animRaf;
    function animate() {
      for (const key of Object.keys(target)) {
        current[key] += (target[key] - current[key]) * EASE;
      }

      if (headMasterGroupRef.current)
        headMasterGroupRef.current.style.transform =
          `translate(${current.headX}px, ${current.headY}px) rotate(${current.rot}deg)`;

      if (faceGroupRef.current)
        faceGroupRef.current.style.transform = `translate(0px, 0px)`;

      if (eyesGroupRef.current)
        eyesGroupRef.current.style.transform =
          `translate(${current.eyeX}px, ${current.eyeY}px)`;

      if (earsLRef.current)
        earsLRef.current.style.transform = `translateX(${current.earL}px)`;

      if (earsRRef.current)
        earsRRef.current.style.transform = `translateX(${current.earR}px)`;

      if (eyebrowLRef.current)
        eyebrowLRef.current.style.transform =
          `translateY(${current.ebLY}px) rotate(${current.ebLRot}deg)`;

      if (eyebrowRRef.current)
        eyebrowRRef.current.style.transform =
          `translateY(${current.ebRY}px) rotate(${current.ebRRot}deg)`;

      animRaf = requestAnimationFrame(animate);
    }
    animRaf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(animRaf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#080604', overflow: 'hidden' }}>

      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'block', zIndex: 1 }}
      />

      <div className="hero-overlay">
        <div className="hero-container">

          <div className="hero-left">
            <span className="portfolio-tag">PORTFOLIO</span>
            <h1 className="hero-title">
              Hi, my<br />
              name is <b>Senuja</b><span className="dot">.</span>
            </h1>
            <p className="hero-subtitle">Full Stack Developer</p>
            <p className="hero-subtext">IIT / University of Westminster · Sri Lanka</p>
          </div>

          <div className="hero-right">
            <div ref={avatarRef} className="avatar-wrap">
              <svg viewBox="0 0 702 726" className="master-avatar-svg">
                <g transform="scale(1.20) translate(30,-100)">
                  <defs>
                    <pattern id="stubble-pattern" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="8" height="8" fill="transparent" />
                      <circle cx="2" cy="2" r="1.2" fill={COLOR_LINES} opacity="0.30" />
                      <circle cx="6" cy="6" r="1.2" fill={COLOR_LINES} opacity="0.30" />
                    </pattern>

                    {/* Diagonal stripe pattern for avatar background */}
                    <pattern id="stripe-pattern" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="6" height="6" fill="transparent" />
                      <line x1="0" y1="3" x2="6" y2="3" stroke={COLOR_LINES} strokeWidth="1.2" opacity="0.18" />
                    </pattern>
                  </defs>

                  {/* STRIPE BACKGROUND BAND — behind everything */}
                  <rect
                    x="-1200" y="150"
                    width="2500" height="450"
                    fill="url(#stripe-pattern)"
                  />

                  {/* TORSO */}
                  <g id="torso-layer" transform="scale(1.13) translate(-38, -50)">
                    <path d="M585.93,665.46s-2.24-53.35-55.43-62c-54-8.78-86-21.62-93.73-24.93,1,18-52,61.2-80.63,61.2h-.21c-28.89,0-82.53-43.93-80.59-61.67-5.25,2.34-37.82,16.14-94.79,25.4-53.2,8.66-55.43,62-55.43,62l.59,16.67a8.07,8.07,0,0,0,11.2,7.15c30.86-13,123.49-43.91,218.61,5,80,41.08,180,16.46,216.92,5a19.94,19.94,0,0,0,14-19.74Z" fill={COLOR_SHIRT}/>
                    <path d="M426.35,566.53s33.95,15.6,97.85,25.75c54.46,8.66,56.75,62,56.75,62" fill="none" stroke={COLOR_LINES} strokeWidth="5" strokeLinecap="round" />
                    <path d="M277,566.53s-34,15.6-97.85,25.75c-54.46,8.66-56.75,62-56.75,62" fill="none" stroke={COLOR_LINES} strokeWidth="5" strokeLinecap="round" />
                    <path d="M290.14,522.34c-5.23,24.68-15.39,51.07-15.39,51.07-3.19,16,48.49,57.59,76.17,57.59h.2c27.68,0,79.36-41.62,76.17-57.59,0,0-10.16-26.39-15.38-51.08" fill={COLOR_SKIN} stroke={COLOR_LINES} strokeWidth="5" strokeLinejoin="round" />
                    <path d="M332.93,569.71a28.43,28.43,0,0,0,36.14,0" fill="none" stroke={COLOR_LINES} strokeWidth="4.5" strokeLinecap="round" />
                  </g>

                  {/* MASTER HEAD GROUP */}
                  <g ref={headMasterGroupRef} className="svg-interact-node">

                    <path d="M539.56,330a34.69,34.69,0,0,0-19.39-18.39l-6.88-2.53a33.49,33.49,0,0,0-15.39-2.32V294h-1c2.83-9.45,5.16-22.14,7.05-38.3,2.38-20.48,3.18-39.58,3.21-40.4l.09-2.22,21,11.38-9.74-27.08c-7.53-20.95-17.9-38.58-31-52.75l16.93,5.19-13.62-24C472.1,92.65,445,73.13,411.47,68.2l10.84-6.61-33.48-2.85a140.09,140.09,0,0,0-34.67,1.18l9.89-9.21-35.32,5.42C286,62.69,252.41,82.93,229,116.29c-17.63,25.13-24.75,51.62-27.45,65.3a34.93,34.93,0,0,0,4.26,26.67l-6.33,1.49-.19,8.5c-.21,9.27-.74,50.19,5.12,75.75h-.32v12.78a33.55,33.55,0,0,0-15.44,2.31l-6.8,2.5-.11,0a34.93,34.93,0,0,0-20.16,45c3.32,9,9.87,26.53,13.2,35.41a35.1,35.1,0,0,0,37.06,22.55v6.74c0,76.73,62.42,139.17,139.17,139.18S490.19,498.06,490.2,421.32V414.6a35.11,35.11,0,0,0,36.9-22.54c3.34-8.91,9.87-26.41,13.19-35.37A34.69,34.69,0,0,0,539.56,330Z" fill={COLOR_SKIN} stroke={COLOR_LINES} strokeWidth="5.5" strokeLinejoin="round" />

                    {/* Ears */}
                    <path ref={earsLRef} d="M231.57,390.59l-11.43,5.32a23.19,23.19,0,0,1-29.71-13.74c-3.19-8.52-9.58-25.65-12.77-34.26A23.15,23.15,0,0,1,191,318l6.58-2.42c8.91-3.39,15.78-1.64,22,4.94" fill="none" stroke={COLOR_LINES} strokeWidth="5" strokeLinecap="round" className="svg-interact-node" />
                    <path d="M198.66,364c-6,9.3,6.92,17.76,13.06,11.62,9.88-9.88-6.9-31.17-19.06-31.17" fill="none" stroke={COLOR_LINES} strokeWidth="4.5" strokeLinecap="round" />
                    <path ref={earsRRef} d="M482.36,320.52c6.2-6.58,13.07-8.33,22-4.94l6.59,2.42a23.15,23.15,0,0,1,13.35,29.91c-3.19,8.61-9.58,25.74-12.77,34.26a23.2,23.2,0,0,1-29.72,13.74l-11.42-5.32" fill="none" stroke={COLOR_LINES} strokeWidth="5" strokeLinecap="round" className="svg-interact-node" />
                    <path d="M509.27,344.42c-12.16,0-28.94,21.29-19.07,31.17,6.15,6.14,19.07-2.32,13.07-11.62" fill="none" stroke={COLOR_LINES} strokeWidth="4.5" strokeLinecap="round" />

                    <ellipse cx="242" cy="378" rx="9" ry="13" fill={COLOR_LINES} opacity="0.10" />
                    <ellipse cx="468" cy="378" rx="9" ry="13" fill={COLOR_LINES} opacity="0.10" />

                    {/* Stubble */}
                    <path d="M351,514.25h0c-68.51,0-124-46.38-124-103.6v3.58A124.06,124.06,0,0,0,351,538.29h0A124.06,124.06,0,0,0,475.08,414.23v-3.58C475.08,467.87,419.54,514.25,351,514.25Z" fill="url(#stubble-pattern)" />
                    <rect x="328" y="482" width="46" height="8" rx="2.5" fill="url(#stubble-pattern)" />

                    {/* HAIR */}
                    <g id="hair-spikes-layer">
                      <path d="M409.55,174.85c25.85,8.42,53,22.56,70.66,38.23-.87-2.61-1.84-5.12-2.71-7.54.68.67,1.26,1.35,1.93,2A170,170,0,0,0,475,188.4a214.86,214.86,0,0,1,28.17,12.68c-14.52-40.36-39.2-63.49-68-75.1a174.68,174.68,0,0,1,42,7.45C450.79,87,410.62,77.1,371.23,83.78c4.55-3.1,9.77-6.39,15.48-9.87-31.84-2.71-55.84,5.9-73.65,18.19,5-5.51,11-14.32,18-20.81-90.2,13.84-110.14,92-114.3,113.24-4.77,19.33,15.48,30.1,15.48,30.1s39.68-22.16,95.34-33.68c25.64,3.87,52.45,10,68.71,24.49a168.73,168.73,0,0,0-13.35-31.17C391.65,174.18,400.55,174.27,409.55,174.85Z" fill={COLOR_HAIR} stroke={COLOR_LINES} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M475.78,301c12.82-13.38,15.71-86.6,15.71-86.6l-12-3S478,251.56,475.78,301Z" fill={COLOR_HAIR} stroke={COLOR_LINES} strokeWidth="5" strokeLinecap="round" />
                      <path d="M231.18,214.05l-16.36,3.87s-1.55,68.82,9.58,83.63C228.08,252.19,231.18,214.05,231.18,214.05Z" fill={COLOR_HAIR} stroke={COLOR_LINES} strokeWidth="5" strokeLinecap="round" />
                    </g>

                    {/* FACE — nose, mouth, glasses */}
                    <g ref={faceGroupRef} className="svg-interact-node">
                      <path d="M334,366l-3,35c-.5,8,4.5,15,13,18a20,20,0,0,0,25,0c7.5-3,12.5-10,12-18" fill="none" stroke={COLOR_LINES} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M290,462 C315,485 380,485 408,462" fill="none" stroke={COLOR_LINES} strokeWidth="5.5" strokeLinecap="round" />
                      <path d="M373.45,301.64c-4.55-1.64-11.13-2.71-20.32-2.71-4.45,0-14.33.29-22.46,2.71H219.47v41.53c0,27.48,19.55,43.65,53.81,44.71v.1H277v-.2c34.26-1.06,53.81-17.22,53.81-44.71V315.19c2.42-1.35,9.58-3.29,20.33-3.48,11.71-.29,18.19,1.65,20.13,2.9v28.56c0,27.48,19.55,43.65,53.81,44.71v.1h3.68v-.2c34.26-1.06,53.81-17.22,53.81-44.71V301.64Zm-55.36,41.53c0,11.13-4,19.06-12.1,24.39-7.16,4.74-17.81,7.35-30.77,7.54-13-.19-23.62-2.8-30.78-7.54-8.13-5.33-12.1-13.36-12.1-24.39V314.42h85.85v28.75Zm151.67,0c0,11.13-4,19.06-12.1,24.39-7.17,4.74-17.81,7.35-30.78,7.54-13-.19-23.62-2.8-30.78-7.54C388,362.23,384,354.2,384,343.17V314.42h85.85v28.75Z" fill="none" stroke={COLOR_LINES} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* EYES & EYEBROWS */}
                    <g ref={eyesGroupRef} className="svg-interact-node">

                      {/* LEFT EYEBROW */}
                      <g ref={eyebrowLRef} style={{ transformOrigin: '263px 299px' }}>
                        <g transform="translate(527, -36) scale(-1, 1)">
                          <path d="M228,299c15-18,48-23,71-13l-1,5.5c-12-6-45-2-65,21.5Z" fill={COLOR_DARK} />
                        </g>
                      </g>

                      {/* RIGHT EYEBROW */}
                      <g ref={eyebrowRRef} style={{ transformOrigin: '438px 299px' }}>
                        <g transform="translate(877, -36) scale(-1, 1)">
                          <path d="M474,299c-15-18-48-23-71-13l1,5.5c12-6,45-2,65,21.5Z" fill={COLOR_DARK} />
                        </g>
                      </g>

                      {/* PUPILS */}
                      <circle cx="273" cy="331" r="9.5" fill={COLOR_DARK} />
                      <circle cx="429" cy="331" r="9.5" fill={COLOR_DARK} />
                      <line x1="267" y1="347" x2="279" y2="347" stroke={COLOR_LINES} strokeWidth="4.5" strokeLinecap="round" />
                      <line x1="423" y1="347" x2="435" y2="347" stroke={COLOR_LINES} strokeWidth="4.5" strokeLinecap="round" />
                    </g>

                  </g>
                </g>
              </svg>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .hero-overlay {
          position: relative;
          width: 100%;
          min-height: 100vh;
          z-index: 2;
          display: flex;
          align-items: center;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          align-items: center;
        }

        @media (min-width: 768px) {
          .hero-container {
            grid-template-columns: 1.075fr 0.925fr;
            gap: 3rem;
          }
        }

        .hero-left {
          display: flex;
          flex-direction: column;
          color: rgba(255,240,210,0.96);
          padding-left: 0;
          margin-left: -7rem;
          margin-top: -5rem;
        }

        .portfolio-tag {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255,185,50,0.40);
          letter-spacing: 0.25em;
          margin-bottom: 0.75rem;
        }

        .hero-title {
          font-size: 4rem;
          line-height: 1.05;
          font-weight: 400;
          margin-bottom: 1.25rem;
          letter-spacing: -0.02em;
          white-space: nowrap;
        }

        @media (min-width: 992px) {
          .hero-title { font-size: 5.6rem; }
        }

        .hero-title b {
          font-weight: 900;
          color: #fff;
        }

        .hero-title .dot {
          color: #d2912d;
        }

        .hero-subtitle {
          font-size: 2rem;
          font-weight: 700;
          color: #d2912d;
          margin-bottom: 0.5rem;
          letter-spacing: -0.01em;
        }

        .hero-subtext {
          font-size: 12px;
          font-weight: 500;
          color: rgba(255,185,50,0.25);
          letter-spacing: 0.12em;
        }

        .hero-right {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .avatar-wrap {
          width: 100%;
          max-width: 555px;
          position: relative;
          aspect-ratio: 702 / 726;
        }

        .master-avatar-svg {
          width: 100%;
          height: 100%;
          display: block;
          overflow: visible;
        }

        .svg-interact-node {
          transform-origin: 351px 363px;
        }
      `}</style>
    </div>
  );
}
