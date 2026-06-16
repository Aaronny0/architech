import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HardHat } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[lang].nav;
  const location = useLocation();
  
  // Check if we are on the home page to handle transparency
  const isHomePage = location.pathname === '/';
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleLang = () => setLang(lang === Language.FR ? Language.EN : Language.FR);

  // Determine text colors based on transparency state
  // If transparent (Home top): White
  // If scrolled or not Home: Dark Gray / Primary
  const getTextColor = (path: string) => {
    const active = location.pathname === path;
    
    if (isTransparent) {
      return active ? 'text-secondary font-semibold' : 'text-white hover:text-secondary';
    }
    return active ? 'text-secondary font-semibold' : 'text-gray-700 hover:text-secondary';
  };

  const logoColor = isTransparent ? 'text-white' : 'text-primary';
  const menuIconColor = isTransparent ? 'text-white' : 'text-primary';

  const navLinks = [
    { path: '/', label: t.home },
    { path: '/about', label: t.about },
    { path: '/portfolio', label: t.portfolio },
    { path: '/services', label: t.services },
    { path: '/contact', label: t.contact },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-10">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group cursor-pointer no-underline">
            <div className={`p-2 rounded-lg transition-colors duration-300 ${isTransparent ? 'bg-white/10' : 'bg-primary'} group-hover:bg-secondary`}>
               <HardHat className={`h-6 w-6 ${isTransparent ? 'text-white' : 'text-white'}`} />
            </div>
            <span className={`font-heading font-bold text-xl tracking-wider uppercase ${logoColor}`}>
              KEGBE <span className="text-secondary">Arsène</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${getTextColor(link.path)} relative group transition-colors duration-300`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            {/* Lang Toggle */}
            <button 
              onClick={toggleLang}
              className={`px-3 py-1 border rounded-full text-sm font-medium hover:border-secondary hover:text-secondary transition-all ${
                isTransparent ? 'border-white text-white' : 'border-gray-300 text-gray-700'
              }`}
            >
              {lang === Language.FR ? 'EN' : 'FR'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className={`${menuIconColor} focus:outline-none`}>
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-secondary hover:bg-gray-50"
              >
                {link.label}
              </Link>
            ))}

             <button 
              onClick={() => {
                toggleLang();
                setIsOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-base font-medium text-accent"
            >
              Switch to {lang === Language.FR ? 'English' : 'Français'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};