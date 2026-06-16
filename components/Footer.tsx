import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Phone } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-dark text-white py-12 border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Col 1: Brand & Nav */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-white uppercase">KEGBE <span className="text-secondary">Arsène</span></h3>
            <div className="flex flex-col space-y-2 text-gray-400">
              <Link to="/" className="hover:text-secondary transition-colors">{t.nav.home}</Link>
              <Link to="/portfolio" className="hover:text-secondary transition-colors">{t.nav.portfolio}</Link>
              <Link to="/services" className="hover:text-secondary transition-colors">{t.nav.services}</Link>
              <Link to="/contact" className="hover:text-secondary transition-colors">{t.nav.contact}</Link>
            </div>
            <div className="flex items-center gap-2 text-gray-400 pt-2">
              <Phone className="h-4 w-4 text-secondary" />
              <span className="text-sm">+229 0152245486</span>
            </div>
          </div>

          {/* Col 2: Socials */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h4 className="text-lg font-semibold text-secondary">{t.footer.socials}</h4>
            <div className="flex space-x-4">
              <a 
                href="https://www.linkedin.com/in/howen-kegbe-24a2721a9/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-3 rounded-full bg-gray-800 hover:bg-[#0077b5] transition-all duration-300 transform hover:-translate-y-1 border border-gray-700 hover:border-transparent"
              >
                <Linkedin className="h-5 w-5 text-gray-300 group-hover:text-white transition-colors" />
              </a>
              <a 
                href="https://wa.me/2290152245486" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-3 rounded-full bg-gray-800 hover:bg-[#25D366] transition-all duration-300 transform hover:-translate-y-1 border border-gray-700 hover:border-transparent flex items-center justify-center"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-gray-300 group-hover:text-white transition-colors">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
              </a>
              <a 
                href="mailto:tre.kegbe@gmail.com" 
                className="group p-3 rounded-full bg-gray-800 hover:bg-white transition-all duration-300 transform hover:-translate-y-1 border border-gray-700 hover:border-secondary"
              >
                <Mail className="h-5 w-5 text-gray-300 group-hover:text-accent transition-colors" />
              </a>
            </div>
          </div>

          {/* Col 3: Copyright */}
          <div className="flex flex-col items-center md:items-end justify-center space-y-2 text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} KEGBE Arsène. {t.footer.rights}.</p>
            <Link to="/legal" className="hover:text-white transition-colors underline decoration-secondary underline-offset-4">
              {t.footer.legal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};