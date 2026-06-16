import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, PenTool, Cuboid as Cube, HardHat, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, PROJECTS } from '../constants';

interface HomeProps {
  lang: Language;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
];

export const Home: React.FC<HomeProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const featuredProjects = PROJECTS.slice(0, 3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-dark">
        {HERO_IMAGES.map((img, index) => (
          <div 
            key={index}
            className={`absolute inset-0 z-0 transition-opacity duration-[3000ms] ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
          >
            <img 
              src={img} 
              alt={`Interior ${index + 1}`} 
              className={`w-full h-full object-cover transform transition-transform duration-[15000ms] ease-linear ${index === currentImageIndex ? 'scale-110' : 'scale-100'}`} 
            />
          </div>
        ))}
        
        <div className="absolute inset-0 z-1 bg-gradient-to-t from-black/70 via-black/20 to-black/30"></div>
        <div className="absolute inset-0 opacity-10 pointer-events-none tech-grid-bg z-1"></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] animate-fade-in-up">
            {t.hero.title}
          </h1>
          <div className="animate-fade-in-up delay-100 max-w-3xl mx-auto">
            <p className="text-lg md:text-2xl text-white font-medium tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in-up delay-200">
            <Link 
              to="/portfolio"
              className="px-8 py-4 bg-secondary text-white font-semibold rounded shadow-lg hover:bg-white hover:text-primary transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-primary"
            >
              {t.hero.cta_projects}
            </Link>
            <a 
              href="/assets/cv.pdf" 
              target="_blank"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded hover:bg-white hover:text-primary transition-all duration-300 transform hover:-translate-y-1 shadow-lg backdrop-blur-sm"
            >
              {t.hero.cta_cv}
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white z-10">
          <ArrowDown className="h-8 w-8 opacity-80" />
        </div>
        
        <div className="absolute bottom-8 right-8 flex gap-2 z-10">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx} 
              onClick={() => setCurrentImageIndex(idx)}
              className={`h-2 rounded-full transition-all duration-500 ${idx === currentImageIndex ? 'bg-secondary w-8' : 'bg-white/50 w-2 hover:bg-white'}`}
            />
          ))}
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">{t.home.expertise_title}</h2>
             <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-light p-8 rounded-lg group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-secondary">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-primary group-hover:text-secondary transition-colors shadow-sm">
                <PenTool className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{t.services.s1_title}</h3>
              <p className="text-gray-600">{t.services.s1_desc}</p>
            </div>
            <div className="bg-light p-8 rounded-lg group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-secondary">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-primary group-hover:text-secondary transition-colors shadow-sm">
                <Cube className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{t.services.s2_title}</h3>
              <p className="text-gray-600">{t.services.s2_desc}</p>
            </div>
            <div className="bg-light p-8 rounded-lg group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-secondary">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-primary group-hover:text-secondary transition-colors shadow-sm">
                <HardHat className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{t.services.s3_title}</h3>
              <p className="text-gray-600">{t.services.s3_desc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-2">{t.home.featured_projects}</h2>
                <div className="w-20 h-1 bg-secondary"></div>
              </div>
              <Link to="/portfolio" className="hidden sm:flex items-center text-primary font-semibold hover:text-secondary transition-colors">
                {t.home.view_all_projects} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {featuredProjects.map((project) => (
               <div key={project.id} className="group relative h-80 overflow-hidden rounded-lg shadow-lg cursor-pointer bg-dark">
                 <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300"></div>
                 <span className="absolute top-4 right-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                   {project.typeBadge}
                 </span>
                 <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                   <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                   <p className="text-gray-300 text-sm flex items-center">
                     <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
                     {project.location}
                   </p>
                 </div>
               </div>
             ))}
           </div>
           <div className="mt-8 text-center sm:hidden">
              <Link to="/portfolio" className="inline-flex items-center text-primary font-semibold hover:text-secondary transition-colors">
                {t.home.view_all_projects} <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
           </div>
        </div>
      </section>

      <section className="py-24 relative bg-diagonal-pattern">
         <div className="absolute inset-0 bg-primary/90"></div>
         <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-8 leading-tight">
              {t.contact.intro}
            </h2>
            <Link 
              to="/contact"
              className="inline-block bg-white text-primary px-10 py-4 rounded text-lg font-bold hover:bg-dark hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              {t.contact.title}
            </Link>
         </div>
      </section>
    </div>
  );
};