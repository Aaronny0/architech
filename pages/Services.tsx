import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { PenTool, Cuboid as Cube, HardHat, CheckCircle } from 'lucide-react';

interface ServicesProps {
  lang: Language;
}

export const Services: React.FC<ServicesProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const mainServices = [
    {
      icon: <PenTool className="w-8 h-8" />,
      title: t.services.s1_title,
      desc: t.services.s1_desc,
      list: t.services.s1_list
    },
    {
      icon: <Cube className="w-8 h-8" />,
      title: t.services.s2_title,
      desc: t.services.s2_desc,
      list: t.services.s2_list
    },
    {
      icon: <HardHat className="w-8 h-8" />,
      title: t.services.s3_title,
      desc: t.services.s3_desc,
      list: t.services.s3_list
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-light">
      <div className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">{t.nav.services}</h1>
          <p className="text-xl text-secondary font-light max-w-2xl mx-auto">
            {/* @ts-ignore */}
            {t.services.services_intro}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {mainServices.map((service, idx) => (
          <div 
            key={idx} 
            className={`flex flex-col md:flex-row bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className={`w-full md:w-1/3 bg-gradient-to-br from-gray-800 to-dark flex items-center justify-center p-12 relative overflow-hidden`}>
               <div className="absolute inset-0 tech-grid-bg opacity-20"></div>
               <div className="text-white/80 transform scale-150">
                 {service.icon}
               </div>
            </div>

            <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
               <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-light rounded-full text-secondary">
                   {service.icon}
                 </div>
                 <h2 className="text-2xl font-heading font-bold text-primary">{service.title}</h2>
               </div>
               <p className="text-gray-600 mb-6 text-lg">{service.desc}</p>
               <ul className="space-y-2">
                 {service.list.map((item, i) => (
                   <li key={i} className="flex items-center text-gray-700">
                     <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white py-16">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-heading font-bold text-center text-primary mb-12">{t.services.complementary_title}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
               {t.services.complementary_services.map((item, idx) => (
                 <div key={idx} className="p-4 rounded border border-gray-100 hover:border-secondary hover:shadow-md text-center transition-all duration-300 group cursor-default">
                    <div className="w-2 h-2 bg-secondary rounded-full mx-auto mb-3 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-primary">{item}</span>
                 </div>
               ))}
            </div>
         </div>
      </div>

      <div className="py-16 bg-light">
        <div className="max-w-4xl mx-auto px-4">
           <h2 className="text-3xl font-heading font-bold text-center text-primary mb-16">{t.services.timeline_title}</h2>
           <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-secondary to-primary rounded"></div>
              {t.services.timeline_items.map((item, idx) => (
                <div key={idx} className={`relative flex items-center justify-between mb-12 ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                   <div className="w-5/12 bg-white p-6 rounded shadow-md border-l-4 border-secondary hover:-translate-y-1 transition-transform duration-300">
                      <h3 className="font-bold text-lg text-primary mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.description}</p>
                   </div>
                   <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-primary border-4 border-white shadow text-white flex items-center justify-center font-bold z-10">
                     {item.step}
                   </div>
                   <div className="w-5/12"></div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};