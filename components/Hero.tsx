import React from 'react';
import { ResumeData, Language } from '../types';
import { UI_TEXT } from '../constants';
import { BrainCircuit, Cpu, Terminal, Shield } from 'lucide-react';

interface HeroProps {
  data: ResumeData;
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ data, language }) => {
  return (
    <section className="relative pt-20 pb-24 lg:pt-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-xs font-semibold mb-6 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              Open to Work: Senior AI Engineer
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              {language === 'es' ? 'Ingeniería de IA' : 'AI Engineering'} <br />
              <span className="text-slate-400">& {language === 'es' ? 'Sistemas Complejos' : 'Complex Systems'}</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              {data.profile.summary}
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#contact" className="px-8 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition shadow-lg hover:shadow-xl">
                {UI_TEXT[language].sections.contact}
              </a>
              <a href="#experience" className="px-8 py-3 bg-white text-slate-900 border border-slate-300 font-medium rounded-lg hover:bg-slate-50 transition">
                {UI_TEXT[language].sections.experience}
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              <div>
                <div className="text-2xl font-bold text-slate-900">45</div>
                <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">{language === 'es' ? 'Años (Seniority)' : 'Years Old (Seniority)'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">20+</div>
                <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">{language === 'es' ? 'Años Carrera Tech' : 'Years Tech Career'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">MIT</div>
                <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">{language === 'es' ? 'Master FabLab' : 'Master FabLab'}</div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
             <div className="relative w-72 h-72 sm:w-96 sm:h-96 group">
                {/* Background Decor */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-slate-200 rounded-full transform rotate-6 scale-105 transition-transform duration-700 group-hover:rotate-12"></div>
                
                {/* Main Image Container */}
                <div className="absolute inset-0 bg-white border-4 border-white rounded-full shadow-2xl flex items-center justify-center overflow-hidden z-10">
                   <img 
                    src="https://firebasestorage.googleapis.com/v0/b/emprende-total.firebasestorage.app/o/Gemini_Generated_Image_e0wyu8e0wyu8e0wy%20(1).png?alt=media&token=bc648639-f8d3-4721-808b-6085a8910a7f" 
                    alt="Diego Gómez Marín" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                   />
                </div>
                
                {/* Floating Tech Badges */}
                <div className="absolute -right-4 top-16 bg-white p-3 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-bounce z-20" style={{animationDuration: '3.5s'}}>
                   <BrainCircuit className="text-indigo-600" size={24} />
                   <span className="font-bold text-slate-800 text-sm">AI & LLM</span>
                </div>
                <div className="absolute -left-4 bottom-24 bg-white p-3 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-bounce z-20" style={{animationDuration: '4.5s'}}>
                   <Cpu className="text-emerald-600" size={24} />
                   <span className="font-bold text-slate-800 text-sm">Hardware/IoT</span>
                </div>
                 <div className="absolute right-8 bottom-4 bg-white p-3 rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-bounce z-20" style={{animationDuration: '5.5s'}}>
                   <Shield className="text-slate-600" size={24} />
                   <span className="font-bold text-slate-800 text-sm">Defense Exp.</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;