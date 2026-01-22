import React, { useState } from 'react';
import { Language } from './types';
import { RESUME_DATA_ES, RESUME_DATA_EN } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Chatbot from './components/Chatbot';
import { Mail, Phone, MapPin } from 'lucide-react';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('es');
  const [isChatOpen, setIsChatOpen] = useState(false);

  const data = language === 'es' ? RESUME_DATA_ES : RESUME_DATA_EN;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        onChatClick={() => setIsChatOpen(true)} 
      />

      <main>
        <Hero data={data} language={language} />
        <Experience data={data} language={language} />
        <Skills data={data} language={language} />

        {/* Contact Section Footer */}
        <section id="contact" className="bg-white border-t border-slate-200 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">
              {language === 'es' ? '¿Hablamos?' : "Let's Talk"}
            </h2>
            <p className="text-slate-600 mb-10 max-w-xl mx-auto">
              {language === 'es' 
                ? 'Disponible para puestos de Senior AI Engineer. Abierto a retos arquitectónicos complejos.'
                : 'Available for Senior AI Engineer roles. Open to complex architectural challenges.'}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a href={`mailto:${data.profile.email}`} className="flex flex-col items-center p-6 rounded-xl bg-slate-50 hover:bg-slate-100 transition border border-slate-100">
                <Mail className="mb-3 text-slate-700" size={24} />
                <span className="text-sm font-medium">{data.profile.email}</span>
              </a>
              <div className="flex flex-col items-center p-6 rounded-xl bg-slate-50 border border-slate-100">
                <Phone className="mb-3 text-slate-700" size={24} />
                <span className="text-sm font-medium">{data.profile.phone}</span>
              </div>
              <div className="flex flex-col items-center p-6 rounded-xl bg-slate-50 border border-slate-100">
                <MapPin className="mb-3 text-slate-700" size={24} />
                <span className="text-sm font-medium">{data.profile.location}</span>
              </div>
            </div>

            <div className="mt-12 text-sm text-slate-400">
              © {new Date().getFullYear()} Diego Gómez Marín. Built with React & Gemini AI.
            </div>
          </div>
        </section>
      </main>

      <Chatbot 
        language={language} 
        isOpen={isChatOpen} 
        setIsOpen={setIsChatOpen} 
      />
    </div>
  );
};

export default App;