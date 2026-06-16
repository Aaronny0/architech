import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Portfolio } from './pages/Portfolio';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { Language } from './types';

// ScrollToTop component to ensure navigation starts at top
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.FR);

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-body text-dark selection:bg-secondary selection:text-white">
        <Navbar lang={lang} setLang={setLang} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/portfolio" element={<Portfolio lang={lang} />} />
            <Route path="/services" element={<Services lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="/legal" element={<Legal lang={lang} />} />
          </Routes>
        </main>
        <Footer lang={lang} />
      </div>
    </Router>
  );
};

export default App;