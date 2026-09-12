import React from 'react';
import { FaGraduationCap, FaCompass, FaCodeBranch } from 'react-icons/fa';
import { personalInfo, education } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            About <span className="text-violet-500">Me</span>
          </h2>
          <div className="w-16 h-1 bg-violet-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 font-sans text-slate-600 dark:text-slate-400 text-lg">
            Let me introduce myself, what drives me, and where I built my academic foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Panel: Introduction & JSON Editor Profile */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 reveal">
            {/* Biography text */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
              <div className="flex items-center space-x-3 text-violet-500">
                <FaCodeBranch size={22} />
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 dark:text-slate-100">
                  Professional Profile
                </h3>
              </div>
              
              <div className="space-y-4">
                <p className="font-sans text-slate-700 dark:text-slate-350 font-semibold text-lg leading-relaxed">
                  Passionate Software Engineer dedicated to crafting robust, high-performance web products.
                </p>
                
                <div className="border-l-4 border-violet-500 pl-4 py-1 italic text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                  "I specialize in building clean React interfaces, optimizing relational database schemas, and securing Node.js APIs with robust role-based access controls."
                </div>
                
                <p className="font-sans text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                  Hi, I'm <span className="font-semibold text-slate-900 dark:text-slate-200">Pharmullah Ansari</span>. As a Full Stack Developer, I bridge the gap between pixel-perfect user interfaces and secure, scalable server architectures. My workflow centers on writing clean, maintainable code, implementing responsive layouts, and establishing robust security practices (such as JWT authorization and role-based permissions). I love solving complex technical hurdles and continually learning new frameworks.
                </p>
              </div>

              {/* Core Engineering Pillars */}
              <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Core Engineering Pillars
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-350 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold shadow-sm">
                    ⚡ Clean Code Architecture
                  </span>
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-350 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold shadow-sm">
                    🔒 JWT & RBAC Security
                  </span>
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-350 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold shadow-sm">
                    🚀 Query & DB Optimization
                  </span>
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-350 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold shadow-sm">
                    🎨 Responsive Aesthetics
                  </span>
                </div>
              </div>
            </div>

            {/* VS Code Editor Mockup representing programmer facts */}
            <div className="w-full glass-panel rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
              {/* Header Editor Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-100/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
                <div className="flex space-x-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-rose-500"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-400"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-500"></div>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 font-medium">developer.json</span>
                <div className="w-4"></div>
              </div>

              {/* Editor Code Pane */}
              <pre className="p-5 font-mono text-xs sm:text-sm text-left overflow-x-auto bg-slate-950 dark:bg-slate-950/90 text-slate-350 leading-relaxed">
                <code>
{`{
  `}
<span className="text-pink-400">"name"</span>: <span className="text-emerald-400">"{personalInfo.name}"</span>,
  <span className="text-pink-400">"title"</span>: <span className="text-emerald-400">"Full Stack Developer"</span>,
  <span className="text-pink-400">"skills"</span>: [
    <span className="text-amber-300">"React"</span>, <span className="text-amber-300">"JavaScript"</span>, <span className="text-amber-300">"Node.js"</span>,
    <span className="text-amber-300">"PostgreSQL"</span>, <span className="text-amber-300">"Tailwind CSS"</span>
  ],
  <span className="text-pink-400">"database"</span>: [
    <span className="text-amber-300">"PostgreSQL"</span>, <span className="text-amber-300">"SQL Server"</span>
  ],
  <span className="text-pink-400">"tools"</span>: [
    <span className="text-amber-300">"Git"</span>, <span className="text-amber-300">"GitHub"</span>, <span className="text-amber-300">"Postman"</span>
  ],
  <span className="text-pink-400">"security"</span>: [
    <span className="text-emerald-400">"JWT"</span>, <span className="text-emerald-400">"RBAC"</span>
  ],
  <span className="text-pink-400">"openToRelocate"</span>: <span className="text-blue-400">true</span>,
  <span className="text-pink-400">"drivenBy"</span>: <span className="text-emerald-400">"Coffee & Code"</span>
{`}`}
                </code>
              </pre>
            </div>
          </div>

          {/* Right Panel: Career Goal & Education & Facts */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 reveal" style={{ transitionDelay: '0.2s' }}>
            {/* Quick Details Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
                Fast Facts
              </h3>
              <div className="space-y-3 font-sans text-sm">
                <div className="flex justify-between py-2 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-slate-500 dark:text-slate-400">Location</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{personalInfo.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-slate-500 dark:text-slate-400">Email</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200 hover:text-violet-500 transition-colors">
                    <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200/50 dark:border-slate-800/50">
                  <span className="text-slate-500 dark:text-slate-400">Employment Status</span>
                  <span className="font-medium text-emerald-500 dark:text-emerald-400">Open for Opportunities</span>
                </div>
                <div className="flex justify-between py-2 mb-4">
                  <span className="text-slate-500 dark:text-slate-400">Main Focus</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">React & API Architectures</span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-200/50 dark:border-slate-800/50">
                <a
                  href={personalInfo.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white font-semibold text-sm rounded-xl transition-all duration-300 hover:shadow-md cursor-pointer"
                >
                  📄 View & Print Resume
                </a>
              </div>
            </div>

            {/* Career Goal Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center space-x-3 text-violet-500">
                <FaCompass size={22} className="animate-spin-slow" style={{ animationDuration: '8s' }} />
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 dark:text-slate-100">
                  Career Goal
                </h3>
              </div>
              <p className="font-sans text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                {personalInfo.careerGoal}
              </p>
            </div>

            {/* Highlighted Education Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-violet-500">
                  <FaGraduationCap size={26} />
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 dark:text-slate-100">
                    Featured Education
                  </h3>
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-base sm:text-lg text-slate-805 dark:text-slate-200 leading-snug">
                    {education[0].degree}
                  </h4>
                  <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
                    {education[0].university}
                  </p>
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 rounded-full mt-2">
                    {education[0].year}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                <a
                  href="#timeline"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-violet-500 hover:text-violet-650 dark:hover:text-violet-400 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  View Full Academic Timeline &rarr;
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
