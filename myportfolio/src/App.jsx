import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import Navbar from '@/components/Navbar';
import Home from '@/pages/Home';
import Landing from '@/pages/Landing';
import Projects from '@/pages/Projects';
import About from '@/pages/About';
import Skills from '@/pages/Skills';
import Core from '@/pages/Core';
import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      <Router>
        <ScrollToTop />
        <CustomCursor />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Landing />} />
          <Route path="/projects/view" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/core" element={<Core />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
