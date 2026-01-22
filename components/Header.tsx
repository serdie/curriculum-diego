import React from 'react';
import { Language } from '../types';
import { UI_TEXT } from '../constants';
import { Globe, Download, Github, Linkedin } from 'lucide-react';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onChatClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, onChatClick }) => {
  const t = UI_TEXT[language].nav;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-800 rounded-sm flex items-center justify-center text-white font-bold text-lg">
              D
            </div>
            <span className="font-semibold text-slate-800 text-lg tracking-tight hidden sm:block">
              Diego Gómez Marín
            </span>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#experience" className="hover:text-slate-900 transition-colors">{t.experience}</a>
          </nav>

          <div className="flex items-center gap-4">
             {/* Socials Mini */}
             <a href="https://github.com/serdie/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors hidden sm:block">
               <Github size={20} />
             </a>
             <a href="https://linkedin.com/in/diego-marin-298370a6" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors hidden sm:block">
               <Linkedin size={20} />
             </a>

            <button
              onClick={onChatClick}
              className="hidden sm:flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-700 transition-colors shadow-lg shadow-slate-200"
            >
              ✨ {t.chat}
            </button>

            <button
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              className="flex items-center gap-1 text-slate-600 hover:text-slate-900 text-sm font-medium border border-slate-300 rounded-md px-2 py-1"
            >
              <Globe size={16} />
              {language.toUpperCase()}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;