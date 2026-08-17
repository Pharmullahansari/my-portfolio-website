import React from 'react';
import { services } from '../data/portfolioData';

const Services = () => {
  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            Professional <span className="text-violet-500">Services</span>
          </h2>
          <div className="w-16 h-1 bg-violet-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 font-sans text-slate-600 dark:text-slate-400 text-lg">
            I offer tailored engineering services to build custom software, database schemas, and responsive user interfaces.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover-glow group reveal"
              style={{ transitionDelay: `${idx * 0.12}s` }}
            >
              <div>
                {/* Icon wrapper with hover scale */}
                <div className="inline-flex p-3 bg-violet-500/10 text-violet-500 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl sm:text-3xl">
                    {service.icon}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-slate-850 dark:text-slate-100 mb-3">
                  {service.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
