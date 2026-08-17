import React from 'react';
import { FaBriefcase, FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';
import { experience, education } from '../data/portfolioData';

const Timeline = () => {
  return (
    <section id="timeline" className="py-20 relative grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            Experience & <span className="text-violet-500">Education</span>
          </h2>
          <div className="w-16 h-1 bg-violet-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 font-sans text-slate-600 dark:text-slate-400 text-lg">
            My professional timeline and academic path, representing coding milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Experience Section */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 bg-violet-500/10 text-violet-500 rounded-lg">
                <FaBriefcase size={20} />
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 dark:text-slate-100">
                Work Experience
              </h3>
            </div>

            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 pl-6 space-y-8">
              {experience.map((exp, idx) => (
                <div 
                  key={idx} 
                  className="relative group reveal"
                  style={{ transitionDelay: `${idx * 0.15}s` }}
                >
                  {/* Timeline node circle */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-violet-500 border-4 border-white dark:border-slate-950 group-hover:scale-125 transition-transform duration-300"></span>
                  
                  {/* Content card */}
                  <div className="glass-panel p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover-glow">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                      <h4 className="font-display font-bold text-base sm:text-lg text-slate-850 dark:text-slate-200">
                        {exp.role}
                      </h4>
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-violet-500 whitespace-nowrap">
                        <FaCalendarAlt size={10} /> {exp.period}
                      </span>
                    </div>
                    <div className="font-sans font-medium text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-3">
                      {exp.company}
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 bg-violet-500/10 text-violet-500 rounded-lg">
                <FaGraduationCap size={20} />
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 dark:text-slate-100">
                Education
              </h3>
            </div>

            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 pl-6 space-y-8">
              {education.map((edu, idx) => (
                <div 
                  key={idx} 
                  className="relative group reveal"
                  style={{ transitionDelay: `${idx * 0.15}s` }}
                >
                  {/* Timeline node circle */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-violet-500 border-4 border-white dark:border-slate-950 group-hover:scale-125 transition-transform duration-300"></span>
                  
                  {/* Content card */}
                  <div className="glass-panel p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover-glow">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                      <h4 className="font-display font-bold text-base sm:text-lg text-slate-850 dark:text-slate-200 leading-snug">
                        {edu.degree}
                      </h4>
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-violet-500 whitespace-nowrap">
                        <FaCalendarAlt size={10} /> Class of {edu.year}
                      </span>
                    </div>
                    <div className="font-sans font-medium text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {edu.university}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Timeline;
