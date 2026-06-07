import { Link, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12">
      {/* Left pill – Logo + nav links */}
      <div className="flex items-center gap-4 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 shadow-sm border border-beige-200">
        <Link to="/" className="w-9 h-9 rounded-full bg-foreground flex items-center justify-center">
          <span className="text-background text-xs font-bold font-heading">SR</span>
        </Link>
        <Link
          to="/projects"
          className={`text-sm font-medium transition-colors hover:text-accent ${
            location.pathname === '/projects' ? 'text-accent' : 'text-foreground'
          }`}
        >
          Projects
        </Link>
        <Link
          to="/about"
          className={`text-sm font-medium transition-colors hover:text-accent ${
            location.pathname === '/about' ? 'text-accent' : 'text-foreground'
          }`}
        >
          About
        </Link>
      </div>

      {/* Right pills – Resume + Email */}
      <div className="flex items-center gap-2">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/80 backdrop-blur-md rounded-full px-5 py-2 text-sm font-semibold tracking-widest border border-beige-200 shadow-sm hover:bg-foreground hover:text-background transition-all"
        >
          RESUME
        </a>
        <a
          href="mailto:senuja@example.com"
          className="bg-white/80 backdrop-blur-md rounded-full w-10 h-10 flex items-center justify-center border border-beige-200 shadow-sm hover:bg-foreground hover:text-background transition-all"
        >
          <Mail size={16} />
        </a>
      </div>
    </nav>
  );
}
