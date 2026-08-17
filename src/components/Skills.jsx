import React from 'react';
import { skills } from '../data/portfolioData';
import { FaLaptopCode, FaServer, FaDatabase, FaCode } from 'react-icons/fa';

const Skills = () => {
  // Map categories to high-quality visual icons
  const categoryIcons = {
    'Frontend': <FaLaptopCode className="text-violet-500 dark:text-violet-400" />,
    'Backend': <FaServer className="text-emerald-500 dark:text-emerald-400" />,
    'Database': <FaDatabase className="text-blue-500 dark:text-blue-400" />,
    'Tools & Others': <FaCode className="text-amber-500 dark:text-amber-400" />
  };

  // Custom technology-specific glowing shadows, borders, and backgrounds on hover
  const skillGlows = {
    'React': 'hover:border-sky-400/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.25)] hover:text-sky-500 dark:hover:text-sky-400 hover:bg-sky-400/5',
    'JavaScript': 'hover:border-yellow-400/50 hover:shadow-[0_0_15px_rgba(250,204,21,0.25)] hover:text-yellow-500 dark:hover:text-yellow-400 hover:bg-yellow-400/5',
    'HTML5': 'hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.25)] hover:text-orange-550 dark:hover:text-orange-400 hover:bg-orange-500/5',
    'CSS3': 'hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-500/5',
    'Tailwind CSS': 'hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.25)] hover:text-cyan-500 dark:hover:text-cyan-400 hover:bg-cyan-400/5',
    'Node.js': 'hover:border-green-500/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.25)] hover:text-green-500 dark:hover:text-green-400 hover:bg-green-500/5',
    'Express': 'hover:border-slate-400/50 hover:shadow-[0_0_15px_rgba(148,163,184,0.25)] hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-400/5',
    'REST API': 'hover:border-teal-400/50 hover:shadow-[0_0_15px_rgba(45,212,191,0.25)] hover:text-teal-500 dark:hover:text-teal-400 hover:bg-teal-400/5',
    'JWT Authentication': 'hover:border-purple-400/50 hover:shadow-[0_0_15px_rgba(192,132,252,0.25)] hover:text-purple-550 dark:hover:text-purple-400 hover:bg-purple-400/5',
    'RBAC Security': 'hover:border-rose-400/50 hover:shadow-[0_0_15px_rgba(251,113,133,0.25)] hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-400/5',
    'PostgreSQL': 'hover:border-blue-400/50 hover:shadow-[0_0_15px_rgba(96,165,250,0.25)] hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-400/5',
    'SQL Server': 'hover:border-red-500/50 hover:shadow-[0_0_15px_rgba(239,68,68,0.25)] hover:text-red-500 dark:hover:text-red-400 hover:bg-red-500/5',
    'Git': 'hover:border-orange-600/50 hover:shadow-[0_0_15px_rgba(234,88,12,0.25)] hover:text-orange-600 dark:hover:text-orange-405 hover:bg-orange-600/5',
    'GitHub': 'hover:border-slate-300/50 hover:shadow-[0_0_15px_rgba(203,213,225,0.25)] hover:text-black dark:hover:text-white hover:bg-slate-300/5',
    'VS Code': 'hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] hover:text-blue-500 dark:hover:text-blue-400 hover:bg-blue-500/5',
    'Postman': 'hover:border-orange-500/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.25)] hover:text-orange-500 dark:hover:text-orange-400 hover:bg-orange-500/5',
  };

  const defaultGlow = 'hover:border-violet-400/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] hover:text-violet-500 dark:hover:text-violet-400 hover:bg-violet-500/5';

  return (
    <section id="skills" className="py-20 relative grid-bg overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            Technical <span className="gradient-text font-extrabold">Skills</span> & Tools
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 font-sans text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
            A curated environment of programming languages, libraries, databases, and workflows I master.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((categoryObj, idx) => (
            <div 
              key={categoryObj.category} 
              className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 flex flex-col justify-between hover-glow reveal group"
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6 border-b border-slate-100 dark:border-slate-905 pb-4">
                  <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/40 dark:border-slate-800/60 transition-all duration-300 group-hover:scale-110 group-hover:bg-violet-500/10 group-hover:border-violet-500/20">
                    {categoryIcons[categoryObj.category]}
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-850 dark:text-slate-100 tracking-tight">
                    {categoryObj.category}
                  </h3>
                </div>

                {/* Items layout using flex-wrap tag styling */}
                <div className="flex flex-wrap gap-2.5">
                  {categoryObj.items.map((skill) => {
                    const glowClass = skillGlows[skill.name] || defaultGlow;
                    return (
                      <div 
                        key={skill.name} 
                        className={`flex items-center space-x-2 px-3 py-2 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/50 transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.03] group/item cursor-default ${glowClass}`}
                      >
                        <span className="text-xl sm:text-2xl transition-transform duration-300 group-hover/item:scale-120 group-hover/item:rotate-6">
                          {skill.icon}
                        </span>
                        <span className="font-sans font-semibold text-xs sm:text-sm tracking-wide text-slate-700 dark:text-slate-350 transition-colors group-hover/item:text-inherit">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
