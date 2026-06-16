import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { Mail, Phone, MapPin, Clock, Send, Linkedin, Loader2 } from 'lucide-react';

interface ContactProps {
  lang: Language;
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].contact;
  const [formState, setFormState] = useState({ name: '', email: '', subject: 'Project', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormState({ name: '', email: '', subject: 'Project', message: '' });
    }, 1500);
  };

  return (
    <div className="pt-20 min-h-screen bg-light">
       <div className="bg-dark text-white py-16 relative overflow-hidden">
         <div className="absolute inset-0 bg-diagonal-pattern opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-heading font-bold mb-4">{t.title}</h1>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto">
            {t.intro}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
             <h2 className="text-2xl font-heading font-bold text-primary mb-8">{t.info_title}</h2>
             <div className="space-y-8">
               {[
                 { icon: <Mail />, title: t.info_email, val: "tre.kegbe@gmail.com" },
                 { icon: <Phone />, title: t.info_phone, val: "+229 0152245486" },
                 { icon: <MapPin />, title: t.info_location, val: t.info_location_val },
                 { icon: <Clock />, title: t.info_avail, val: t.info_avail_val }
               ].map((item, idx) => (
                 <div key={idx} className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-primary group-hover:text-white group-hover:bg-secondary transition-all duration-300 shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wide">{item.title}</h4>
                      <p className="text-lg font-medium text-dark group-hover:text-secondary transition-colors">{item.val}</p>
                    </div>
                 </div>
               ))}
             </div>

             <div className="mt-12 pt-12 border-t border-gray-200">
               <h3 className="text-lg font-bold text-primary mb-4">{t.socials}</h3>
               <div className="flex gap-4">
                 <a href="https://www.linkedin.com/in/howen-kegbe-24a2721a9/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow hover:bg-[#0077b5] hover:text-white transition-all">
                   <Linkedin className="w-6 h-6" />
                 </a>
                 <a href="https://wa.me/2290152245486" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow hover:bg-[#25D366] hover:text-white transition-all">
                   <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="w-6 h-6 pointer-events-none">
                     <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                   </svg>
                 </a>
               </div>
             </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-primary">
             <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form_name} *</label>
                  <input required type="text" className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder={t.form_name_placeholder} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form_email} *</label>
                  <input required type="email" className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" placeholder={t.form_email_placeholder} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form_subject} *</label>
                  <select className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all">
                    {t.form_subjects.map((sub, idx) => (
                      <option key={idx}>{sub}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.form_message} *</label>
                  <textarea required rows={4} className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"></textarea>
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-white font-bold py-3 px-6 rounded hover:bg-dark transition-colors flex items-center justify-center gap-2 shadow-lg transform active:scale-95 duration-150 disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> {t.form_sending}</> : <>{t.form_btn} <Send className="w-5 h-5" /></>}
                </button>
                {submitted && <div className="p-4 bg-green-50 text-green-700 rounded border border-green-200 text-center animate-fade-in">{t.form_success}</div>}
             </form>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-heading font-bold text-center mb-8">{t.faq}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {t.faq_items.map((item, idx) => (
               <div key={idx} className="bg-white p-6 rounded shadow-sm hover:shadow-md transition-shadow">
                 <h4 className="font-bold text-primary mb-2">{item.q}</h4>
                 <p className="text-gray-600 text-sm">{item.a}</p>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};