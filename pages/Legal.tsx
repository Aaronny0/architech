import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

export const Legal: React.FC<{lang: Language}> = ({lang}) => {
  const t = TRANSLATIONS[lang];
  return (
    <div className="pt-24 min-h-screen bg-white pb-20">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-heading font-bold text-primary mb-12 text-center border-b pb-4 border-secondary">{t.footer.legal}</h1>
        
        <div className="space-y-10 text-gray-700 text-justify">
          <section>
            <h2 className="text-xl font-bold text-dark mb-4 border-b border-gray-200 pb-2 inline-block">
              {lang === Language.FR ? "1. Éditeur du site" : "1. Publisher"}
            </h2>
            <p>
              {lang === Language.FR 
                ? "Le présent site est édité par KEGBE Arsène, Technicien Supérieur & Ingénieur, résidant à Cotonou, Bénin." 
                : "This site is published by KEGBE Arsène, Senior Technician & Engineer, residing in Cotonou, Benin."}
            </p>
          </section>

          <section>
             <h2 className="text-xl font-bold text-dark mb-4 border-b border-gray-200 pb-2 inline-block">
               {lang === Language.FR ? "2. Hébergement" : "2. Hosting"}
             </h2>
             <p>Le site est hébergé par GitHub Pages (GitHub Inc.), 88 Colin P Kelly Jr St, San Francisco, CA 94107, United States.</p>
          </section>

          <section>
             <h2 className="text-xl font-bold text-dark mb-4 border-b border-gray-200 pb-2 inline-block">
               {lang === Language.FR ? "3. Propriété Intellectuelle" : "3. Intellectual Property"}
             </h2>
             <p>
               {lang === Language.FR
                 ? "L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés."
                 : "This entire site is subject to French and international legislation on copyright and intellectual property. All reproduction rights are reserved."}
             </p>
          </section>

           <section>
             <h2 className="text-xl font-bold text-dark mb-4 border-b border-gray-200 pb-2 inline-block">
               {lang === Language.FR ? "4. Données Personnelles" : "4. Personal Data"}
             </h2>
             <p>
               {lang === Language.FR
                 ? "Les informations recueillies sur le formulaire de contact sont enregistrées pour la gestion de la clientèle."
                 : "The information collected on the contact form is recorded for customer management."}
             </p>
          </section>
        </div>
      </div>
    </div>
  );
};