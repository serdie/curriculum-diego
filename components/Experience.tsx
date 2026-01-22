import React from 'react';
import { ResumeData, Language } from '../types';
import { UI_TEXT } from '../constants';
import { Briefcase } from 'lucide-react';

interface ExperienceProps {
  data: ResumeData;
  language: Language;
}

const Experience: React.FC<ExperienceProps> = ({ data, language }) => {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-16">
          <div className="p-3 bg-slate-100 rounded-lg">
            <Briefcase className="text-slate-800" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900">{UI_TEXT[language].sections.experience}</h2>
        </div>

        <div className="space-y-12">
          {data.experience.map((job, index) => (
            <div key={index} className="relative pl-8 sm:pl-0">
              {/* Timeline line for desktop */}
              <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-px bg-slate-200 -ml-8 md:-ml-12"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-3">
                  <span className="text-sm font-semibold text-slate-500 block mb-1">{job.period}</span>
                  <div className="text-xs font-medium text-slate-400 uppercase tracking-wide">{job.company}</div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{job.role}</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed italic">{job.description}</p>
                  
                  {job.achievements.length > 0 && (
                    <ul className="space-y-2 mb-6">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start text-slate-600 text-sm">
                          <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {job.stack && (
                    <div className="flex flex-wrap gap-2">
                      {job.stack.map((tech, i) => (
                        <span key={i} className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;