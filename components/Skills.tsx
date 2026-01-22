import React from 'react';
import { ResumeData, Language } from '../types';
import { UI_TEXT } from '../constants';
import { Code2, Server, Cloud } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface SkillsProps {
  data: ResumeData;
  language: Language;
}

const Skills: React.FC<SkillsProps> = ({ data, language }) => {
  // Chart data representing balance of skills
  const chartData = [
    { subject: 'LLM/RAG', A: 95, fullMark: 100 },
    { subject: 'Frontend', A: 90, fullMark: 100 },
    { subject: 'Backend', A: 95, fullMark: 100 },
    { subject: 'DevOps', A: 80, fullMark: 100 },
    { subject: 'Management', A: 85, fullMark: 100 },
    { subject: 'Product', A: 90, fullMark: 100 },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Lists */}
          <div>
            <div className="flex items-center gap-4 mb-12">
                <div className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <Code2 className="text-slate-800" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">{UI_TEXT[language].sections.skills}</h2>
            </div>

            <div className="space-y-8">
              {data.skills.map((skillGroup, index) => (
                <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    {index === 0 && <Code2 size={20} className="text-blue-600"/>}
                    {index === 1 && <Server size={20} className="text-emerald-600"/>}
                    {index === 2 && <Cloud size={20} className="text-purple-600"/>}
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((item, i) => (
                      <span key={i} className="px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-medium border border-slate-100 rounded-lg">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
               <h3 className="text-xl font-bold text-slate-900 mb-6">{UI_TEXT[language].sections.education}</h3>
               <div className="space-y-4">
                 {data.education.map((edu, idx) => (
                    <div key={idx} className="flex justify-between items-start border-b border-slate-200 pb-4 last:border-0">
                        <div>
                            <div className="font-semibold text-slate-800">{edu.degree}</div>
                            <div className="text-sm text-slate-500">{edu.institution}</div>
                        </div>
                    </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
             <h3 className="text-lg font-semibold text-slate-500 mb-8 uppercase tracking-widest text-center w-full">Expertise Profile</h3>
             <div className="w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                        name="Diego"
                        dataKey="A"
                        stroke="#1e293b"
                        strokeWidth={2}
                        fill="#3b82f6"
                        fillOpacity={0.2}
                    />
                    </RadarChart>
                </ResponsiveContainer>
             </div>
             <div className="mt-8 grid grid-cols-2 gap-4 w-full text-center">
                <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-slate-800">100%</div>
                    <div className="text-xs text-slate-500 uppercase mt-1">Remote Ready</div>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-slate-800">45</div>
                    <div className="text-xs text-slate-500 uppercase mt-1">Years of Wisdom</div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;