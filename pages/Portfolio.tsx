import React, { useState, useMemo } from 'react';
import { Language, Project } from '../types';
import { TRANSLATIONS, PROJECTS } from '../constants';
import { X, ZoomIn } from 'lucide-react';

interface PortfolioProps {
  lang: Language;
}

export const Portfolio: React.FC<PortfolioProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<Project | null>(null);

  const categories = [
    { key: 'all', label: t.portfolio.filter_all },
    { key: 'interior', label: t.portfolio.filter_interior },
    { key: '3d', label: t.portfolio.filter_3d },
    { key: 'civil', label: t.portfolio.filter_civil },
    { key: 'concept', label: t.portfolio.filter_concept },
  ];

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter(p => p.category === filter);
  }, [filter]);

  return (
    <div className="pt-20 min-h-screen bg-light pb-20">
      <div className="bg-white shadow-sm py-12 mb-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-heading font-bold text-primary mb-2">{t.nav.portfolio}</h1>
          <div className="w-16 h-1 bg-secondary mx-auto"></div>
        </div>
      </div>

      <div className="sticky top-20 z-30 bg-light/95 backdrop-blur-sm py-4 shadow-sm mb-8 transition-all">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat.key 
                  ? 'bg-primary text-white shadow-lg transform scale-105' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div key={filter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
              onClick={() => setLightboxItem(project)}
            >
              <div className="relative aspect-[4/3] overflow-hidden cursor-pointer">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 w-10 h-10" />
                </div>
                <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-dark text-xs font-bold px-2 py-1 rounded uppercase">
                  {project.typeBadge}
                </span>
              </div>
              <div className="p-5">
                 <h3 className="text-xl font-heading font-bold text-primary mb-1">{project.title}</h3>
                 <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
                   <span>{project.location}</span>
                   <span className="text-secondary font-medium uppercase text-xs tracking-wider border border-secondary/30 px-2 py-0.5 rounded">
                     {project.category}
                   </span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setLightboxItem(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-secondary transition-colors"
            onClick={() => setLightboxItem(null)}
          >
            <X className="w-10 h-10" />
          </button>

          <div 
            className="max-w-5xl w-full max-h-[90vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={lightboxItem.image} 
              alt={lightboxItem.title} 
              className="w-full h-auto max-h-[80vh] object-contain rounded shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="text-2xl text-white font-heading">{lightboxItem.title}</h3>
              <p className="text-gray-400">{lightboxItem.location} - {lightboxItem.typeBadge}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};