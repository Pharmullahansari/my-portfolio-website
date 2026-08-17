import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaFolder, FaCheckCircle, FaShoppingCart, FaBuilding, FaUserCheck, FaRegNewspaper, FaMobileAlt } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

// Interactive, code-driven visual mockup for each project card to showcase CSS & layout skills
const ProjectMockup = ({ projectId }) => {
  switch (projectId) {
    case 'employee-mgt-system':
      return (
        <div className="w-full h-full bg-slate-900 text-slate-200 p-4 font-mono text-[9px] flex flex-col justify-between select-none">
          {/* Top Admin Header */}
          <div className="flex justify-between items-center border-b border-slate-700 pb-1.5 mb-2">
            <span className="font-bold flex items-center gap-1 text-violet-400">
              <FaUserCheck size={9} /> EMS Admin
            </span>
            <span className="bg-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded text-[7px] font-sans">RBAC: Active</span>
          </div>
          {/* Stats widgets */}
          <div className="grid grid-cols-3 gap-1.5 mb-2">
            <div className="bg-slate-800 p-1 rounded border border-slate-700/50">
              <div className="text-slate-500 text-[7px]">Employees</div>
              <div className="font-bold text-slate-200">142</div>
            </div>
            <div className="bg-slate-800 p-1 rounded border border-slate-700/50">
              <div className="text-slate-500 text-[7px]">Active Roles</div>
              <div className="font-bold text-violet-400">3</div>
            </div>
            <div className="bg-slate-800 p-1 rounded border border-slate-700/50">
              <div className="text-slate-500 text-[7px]">Payroll Status</div>
              <div className="font-bold text-emerald-400">Paid</div>
            </div>
          </div>
          {/* Employee list grid */}
          <div className="space-y-1 overflow-hidden flex-1">
            <div className="flex justify-between bg-slate-850 p-1 rounded items-center">
              <span>John Doe (Manager)</span>
              <span className="bg-violet-500/20 text-violet-400 px-1 rounded text-[7px]">Write</span>
            </div>
            <div className="flex justify-between bg-slate-850 p-1 rounded items-center">
              <span>Jane Smith (Developer)</span>
              <span className="bg-cyan-500/20 text-cyan-400 px-1 rounded text-[7px]">Read</span>
            </div>
          </div>
        </div>
      );
      
    case 'times-nepal':
      return (
        <div className="w-full h-full bg-stone-100 text-stone-900 p-4 font-serif flex flex-col justify-between select-none">
          {/* Header */}
          <div className="text-center border-b-2 border-stone-800 pb-1 mb-2">
            <h4 className="font-black text-[12px] tracking-wide flex items-center justify-center gap-1">
              <FaRegNewspaper size={10} /> THE TIMES NEPAL
            </h4>
            <div className="text-[6px] font-sans text-stone-500 flex justify-between px-1">
              <span>Vol. XII No. 24</span>
              <span>Sunday, Aug 2026</span>
            </div>
          </div>
          {/* Main article */}
          <div className="flex-1 space-y-1.5 overflow-hidden">
            <div className="text-[9px] font-bold leading-tight hover:underline cursor-pointer">
              IT Revolution Sparks Growth in Kathmandu Hub
            </div>
            <div className="text-[7px] text-stone-600 leading-snug line-clamp-3 font-sans">
              Local startups lead digital expansion, integrating cloud platforms and custom full-stack database architectures.
            </div>
          </div>
          {/* Categories tag bar */}
          <div className="flex gap-1 pt-1 border-t border-stone-300 font-sans text-[6px] text-stone-500">
            <span>Politics</span>
            <span>•</span>
            <span>Business</span>
            <span>•</span>
            <span>Technology</span>
          </div>
        </div>
      );
      
    case 'rental-house-mgt':
      return (
        <div className="w-full h-full bg-slate-900 text-slate-200 p-4 font-sans text-[9px] flex flex-col justify-between select-none">
          {/* Top Search bar mockup */}
          <div className="flex items-center gap-1 bg-slate-800 rounded px-1.5 py-1 mb-2 border border-slate-700">
            <span className="text-slate-400 text-[8px]">🔍 Search: Kathmandu</span>
          </div>
          
          <div className="grid grid-cols-12 gap-2 flex-1 items-stretch overflow-hidden">
            {/* Left list */}
            <div className="col-span-7 space-y-1">
              <div className="bg-slate-800 p-1.5 rounded border border-violet-500/30 flex flex-col">
                <span className="font-bold text-[8px]">Green Valley Villa</span>
                <span className="text-violet-400 text-[8px] font-mono">$1,200/mo</span>
              </div>
              <div className="bg-slate-800 p-1.5 rounded border border-slate-700/50 flex flex-col">
                <span className="font-bold text-[8px]">Modern Apartment</span>
                <span className="text-slate-400 text-[8px] font-mono">$850/mo</span>
              </div>
            </div>
            {/* Right map visual */}
            <div className="col-span-5 bg-slate-950 rounded border border-slate-800 p-1 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-30"></div>
              {/* Dot pins */}
              <div className="w-2 h-2 bg-rose-500 rounded-full animate-ping absolute top-1/3 left-1/3"></div>
              <div className="w-1.5 h-1.5 bg-rose-500 rounded-full absolute top-1/3 left-1/3"></div>
              
              <div className="w-1.5 h-1.5 bg-violet-500 rounded-full absolute bottom-1/4 right-1/4"></div>
              <span className="text-[6px] font-mono text-slate-500 mt-auto">MAP VIEW</span>
            </div>
          </div>
        </div>
      );
      
    case 'pmu-e-dpr':
      return (
        <div className="w-full h-full bg-slate-950 text-slate-200 p-4 font-sans text-[9px] flex flex-col justify-between select-none">
          {/* Header */}
          <div className="flex justify-between items-center mb-2 border-b border-slate-800 pb-1.5">
            <span className="font-bold text-slate-100 flex items-center gap-1">
              <FaBuilding size={9} className="text-violet-500" /> PMU e-DPR Portal
            </span>
            <span className="bg-violet-500/20 text-violet-400 px-1 rounded text-[7px]">ID: 1042</span>
          </div>
          {/* Progress Widget */}
          <div className="space-y-2 flex-1 justify-center flex flex-col">
            <div>
              <div className="flex justify-between text-[7px] text-slate-400 mb-0.5">
                <span>Phase I Progress</span>
                <span className="font-mono">78%</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-violet-500 h-full rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[7px] text-slate-400 mb-0.5">
                <span>Daily Log Reports</span>
                <span className="font-mono text-emerald-400">12 / 12 Approved</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
          {/* Footer bar */}
          <div className="flex justify-between text-[7px] text-slate-500 mt-2 font-mono">
            <span>Server: SQL Server</span>
            <span>DPR Generated ✔</span>
          </div>
        </div>
      );
      
    case 'ecommerce-project':
      return (
        <div className="w-full h-full bg-zinc-900 text-zinc-100 p-4 font-sans text-[9px] flex flex-col justify-between select-none">
          {/* Header with Cart */}
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5 mb-2">
            <span className="font-bold text-zinc-100 flex items-center gap-1">
              <FaShoppingCart size={9} className="text-pink-500" /> TechCart
            </span>
            <div className="relative">
              <span className="bg-pink-500 text-white rounded-full px-1 text-[7px]">3</span>
            </div>
          </div>
          {/* Product Items */}
          <div className="grid grid-cols-2 gap-2 flex-1 items-center">
            <div className="bg-zinc-850 p-1.5 rounded border border-zinc-800 flex flex-col justify-between h-full">
              <div className="bg-zinc-800 h-10 rounded flex items-center justify-center text-[7px] text-zinc-500">Wireless Buds</div>
              <div className="flex justify-between items-center mt-1">
                <span className="font-bold text-pink-400 font-mono">$49.99</span>
                <button className="bg-pink-600 text-white px-1 rounded text-[7px] cursor-default">Add</button>
              </div>
            </div>
            <div className="bg-zinc-850 p-1.5 rounded border border-zinc-800 flex flex-col justify-between h-full">
              <div className="bg-zinc-800 h-10 rounded flex items-center justify-center text-[7px] text-zinc-500">Smart Watch</div>
              <div className="flex justify-between items-center mt-1">
                <span className="font-bold text-pink-400 font-mono">$89.99</span>
                <button className="bg-pink-600 text-white px-1 rounded text-[7px] cursor-default">Add</button>
              </div>
            </div>
          </div>
        </div>
      );
      
    case 'react-native-app':
      return (
        <div className="w-full h-full bg-slate-950 p-4 flex items-center justify-center select-none">
          {/* Smartphone Frame Mockup */}
          <div className="w-24 h-40 border-[2px] border-slate-700 rounded-2xl bg-slate-900 p-1 flex flex-col justify-between relative overflow-hidden shadow-lg">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-2 bg-slate-700 rounded-b-md z-20"></div>
            {/* App Header */}
            <div className="bg-slate-800/80 pt-1.5 pb-1 px-1 border-b border-slate-800 flex justify-between items-center text-[5px] text-slate-300 font-mono">
              <FaMobileAlt size={6} className="text-cyan-400 animate-bounce" />
              <span>MobileApp</span>
              <span>100% 🔋</span>
            </div>
            {/* App Body */}
            <div className="flex-1 p-1 flex flex-col justify-center space-y-1 text-center font-sans text-[6px]">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 mx-auto mb-1"></div>
              <div className="font-bold text-slate-200">Welcome Back</div>
              <div className="text-[5px] text-slate-500">Offline database synced</div>
            </div>
            {/* Home indicator bar */}
            <div className="w-8 h-0.5 bg-slate-600 mx-auto rounded-full mt-0.5"></div>
          </div>
        </div>
      );
      
    default:
      return (
        <div className="w-full h-full bg-slate-800 flex items-center justify-center">
          <FaFolder size={40} className="text-slate-600" />
        </div>
      );
  }
};

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full Stack', 'Frontend', 'Mobile'];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'Full Stack') {
      return project.techStack.includes('Node.js') || project.techStack.includes('PostgreSQL') || project.techStack.includes('SQL Server');
    }
    if (filter === 'Frontend') {
      return project.techStack.includes('React') && !project.techStack.includes('Node.js') && !project.techStack.includes('React Native');
    }
    if (filter === 'Mobile') {
      return project.techStack.includes('React Native');
    }
    return true;
  });

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            My <span className="text-violet-500">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-violet-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 font-sans text-slate-600 dark:text-slate-400 text-lg">
            A curated list of engineering assignments and projects representing different stages of stack complexity.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap gap-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 text-sm font-semibold rounded-full border transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'bg-violet-600 dark:bg-violet-500 border-violet-600 dark:border-violet-500 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-violet-500 hover:text-violet-500 dark:hover:text-violet-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div 
              key={project.id} 
              className="glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover-glow reveal"
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
              
              {/* Card visual showcase */}
              <div className="h-48 border-b border-slate-200 dark:border-slate-800 relative overflow-hidden group">
                <ProjectMockup projectId={project.id} />
                {/* Floating link overlay on hover */}
                <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-violet-600 hover:bg-violet-700 text-white rounded-full transition-transform duration-300 hover:scale-110"
                    title="View Source on GitHub"
                  >
                    <FaGithub size={20} />
                  </a>
                  <a 
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-full transition-transform duration-300 hover:scale-110"
                    title="View Live Demo"
                  >
                    <FaExternalLinkAlt size={16} />
                  </a>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-100 leading-snug">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="flex items-center gap-1 shrink-0 text-[10px] font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-400 px-2 py-0.5 border border-violet-500/20 rounded-full uppercase tracking-wider">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-4">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack badging */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span 
                        key={tech} 
                        className="font-mono text-[10px] font-medium bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions buttons for mobile / screen readers */}
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200/50 dark:border-slate-800/50 font-sans text-xs">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                    >
                      <FaGithub /> Code Repo
                    </a>
                    <a 
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors font-semibold"
                    >
                      Demo <FaExternalLinkAlt size={10} />
                    </a>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
