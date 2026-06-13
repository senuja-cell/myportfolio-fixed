import { Link, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap');

        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          text-decoration: none;
          color: rgba(255,200,80,0.55);
          transition: color 0.2s ease;
          padding: 2px 0;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1px;
          background: rgba(255,185,50,0.6);
          transform: scaleX(0);
          transition: transform 0.2s ease;
          transform-origin: left;
        }
        .nav-link:hover { color: rgba(255,215,100,0.95); }
        .nav-link:hover::after { transform: scaleX(1); }
        .nav-link.active {
          color: rgba(255,215,100,0.95);
        }
        .nav-link.active::after { transform: scaleX(1); }

        .nav-pill-btn {
          font-family: 'Inter', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          color: rgba(255,200,80,0.75);
          background: rgba(255,185,50,0.07);
          border: 1px solid rgba(255,185,50,0.22);
          border-radius: 30px;
          padding: 7px 20px;
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.18s, box-shadow 0.18s;
          white-space: nowrap;
        }
        .nav-pill-btn:hover {
          background: rgba(255,245,220,0.92);
          border-color: rgba(255,220,80,0.7);
          color: #2a1a00;
          transform: translateY(-1px);
          box-shadow: 0 4px 16px rgba(180,120,20,0.28);
        }

        .nav-icon-btn {
          display: flex; align-items: center; justify-content: center;
          width: 38px; height: 38px;
          color: rgba(255,200,80,0.70);
          background: rgba(255,185,50,0.07);
          border: 1px solid rgba(255,185,50,0.22);
          border-radius: 50%;
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.18s, box-shadow 0.18s;
        }
        .nav-icon-btn:hover {
          background: rgba(255,245,220,0.92);
          border-color: rgba(255,220,80,0.7);
          color: #2a1a00;
          transform: translateY(-1px);
          box-shadow: 0 4px 16px rgba(180,120,20,0.28);
        }

        .logo-btn {
          display: flex; align-items: center; justify-content: center;
          width: 38px; height: 38px; border-radius: 50%;
          overflow: hidden;
          border: 1.5px solid rgba(255,185,50,0.35);
          background: rgba(255,185,50,0.08);
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.18s;
          flex-shrink: 0;
          text-decoration: none;
        }
        .logo-btn:hover {
          border-color: rgba(255,200,80,0.65);
          box-shadow: 0 0 14px 3px rgba(255,175,30,0.22);
          transform: translateY(-1px);
        }
        .logo-btn img {
          width: 100%; height: 100%; object-fit: cover;
        }
      `}</style>

      <nav style={{
        position: 'fixed', top: '1.4rem', left: 0, right: 0,
        zIndex: 50,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 1.75rem',
      }}>

        {/* Left pill — logo + nav links */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1.4rem',
          background: 'rgba(18,14,8,0.80)',
          backdropFilter: 'blur(20px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
          border: '1px solid rgba(255,185,50,0.16)',
          borderRadius: '40px',
          padding: '7px 18px 7px 7px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.45), 0 1px 0 rgba(255,200,80,0.07) inset',
        }}>
          <Link to="/" className="logo-btn">
            <img src="/logo.jpeg" alt="SR Logo" />
          </Link>

          <div style={{ width: '1px', height: '16px', background: 'rgba(255,185,50,0.15)' }} />

          <Link to="/projects" className={`nav-link ${isActive('/projects') ? 'active' : ''}`}>
            Projects
          </Link>
          <Link to="/skills" className={`nav-link ${isActive('/skills') ? 'active' : ''}`}>
            Skills
          </Link>
          <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>
            About
          </Link>
        </div>

        {/* Right pill — RESUME + Email */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'rgba(18,14,8,0.80)',
          backdropFilter: 'blur(20px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
          border: '1px solid rgba(255,185,50,0.16)',
          borderRadius: '40px',
          padding: '7px 7px 7px 14px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.45), 0 1px 0 rgba(255,200,80,0.07) inset',
        }}>
          <a
            href="/Senuja_Ranmith_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-pill-btn"
          >
            RESUME
          </a>
          <a
            href="mailto:senujaranmith3169@gmail.com"
            className="nav-icon-btn"
            title="senujaranmith3169@gmail.com"
          >
            <Mail size={15} />
          </a>
        </div>

      </nav>
    </>
  );
}
