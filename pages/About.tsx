import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, SKILLS } from '../constants';
import { Download, Clock, Award, Users } from 'lucide-react';

interface AboutProps {
  lang: Language;
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="pt-20 w-full bg-light min-h-screen">
      <section className="bg-primary text-white py-20 relative overflow-hidden">
         <div className="absolute inset-0 tech-grid-bg opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
           <h1 className="text-4xl font-heading font-bold mb-4">{t.about.title}</h1>
           <p className="text-xl text-secondary font-light">{t.about.subtitle}</p>
         </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
               <div className="relative">
                 <img 
                   src="https://picsum.photos/600/800?grayscale" 
                   alt="Profile" 
                   className="w-full rounded-lg shadow-2xl border-4 border-white"
                 />
                 <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary/20 rounded-full z-0 blur-xl"></div>
               </div>

               <div className="space-y-4">
                 <div className="bg-white p-6 rounded shadow-sm border-l-4 border-secondary flex items-center gap-4">
                    <Clock className="text-gray-400 h-8 w-8" />
                    <div>
                      <p className="text-3xl font-bold text-primary">{t.about.stat_years_val}</p>
                      <p className="text-sm text-gray-500 uppercase tracking-wide">{t.about.years}</p>
                    </div>
                 </div>
                 <div className="bg-white p-6 rounded shadow-sm border-l-4 border-accent flex items-center gap-4">
                    <Award className="text-gray-400 h-8 w-8" />
                    <div>
                      <p className="text-3xl font-bold text-primary">{t.about.stat_projects_val}</p>
                      <p className="text-sm text-gray-500 uppercase tracking-wide">{t.about.projects}</p>
                    </div>
                 </div>
                 <div className="bg-white p-6 rounded shadow-sm border-l-4 border-primary flex items-center gap-4">
                    <Users className="text-gray-400 h-8 w-8" />
                    <div>
                      <p className="text-3xl font-bold text-primary">{t.about.stat_clients_val}</p>
                      <p className="text-sm text-gray-500 uppercase tracking-wide">{t.about.clients}</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-16">
             <div className="prose prose-lg text-gray-600">
               <p className="leading-relaxed mb-6">{t.about.bio_1}</p>
               <p className="leading-relaxed">{t.about.bio_2}</p>
               <div className="mt-8">
                 <a href="/assets/cv.pdf" className="inline-flex items-center px-6 py-3 bg-primary text-white rounded hover:bg-secondary transition-colors duration-300 shadow-md">
                   <Download className="mr-2 h-5 w-5" />
                   {t.about.download_cv}
                 </a>
               </div>
             </div>

             <div>
               <h3 className="text-2xl font-heading font-bold text-primary mb-8 flex items-center">
                 <span className="w-2 h-8 bg-secondary mr-4 rounded-sm"></span>
                 {t.skills.title}
               </h3>
               <div className="grid grid-cols-1 gap-6">
                 {SKILLS.map((skill, idx) => (
                   <div key={idx} className="relative pt-1">
                     <div className="flex mb-2 items-center justify-between">
                       <div>
                         <span className="text-sm font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary bg-blue-100">
                           {skill.name}
                         </span>
                       </div>
                       <div className="text-right">
                         <span className="text-xs font-semibold inline-block text-primary">{skill.level}%</span>
                       </div>
                     </div>
                     <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                       <div style={{ width: `${skill.level}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out"></div>
                     </div>
                   </div>
                 ))}
               </div>
             </div>

             <div>
                <h3 className="text-2xl font-heading font-bold text-primary mb-8 flex items-center">
                 <span className="w-2 h-8 bg-secondary mr-4 rounded-sm"></span>
                 {t.values.title}
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white p-6 rounded border-t-4 border-secondary hover:shadow-md transition-shadow">
                       <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                         <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                       </div>
                       {/* @ts-ignore */}
                       <h4 className="font-bold text-lg mb-2">{t.values[`v${i}_title`]}</h4>
                       {/* @ts-ignore */}
                       <p className="text-sm text-gray-500">{t.values[`v${i}_desc`]}</p>
                    </div>
                  ))}
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};