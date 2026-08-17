import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronDown, FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  const words = ["Full Stack Developer", "Software Engineer", "React & Node.js Developer"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  // Typing effect hook
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      // Pause at the end of word before erasing
      const pauseTimeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(pauseTimeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setText(words[index].substring(0, subIndex + (reverse ? -1 : 1)));
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden grid-bg"
    >
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-violet-500/10 dark:bg-violet-500/15 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Introductions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6 reveal">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 font-sans text-sm font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Available for Hire & Internships</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-slate-900 dark:text-white">
              Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
            </h1>

            {/* Subtitle with typing animation cursor */}
            <h2 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-slate-700 dark:text-slate-200 min-h-[40px]">
              Professional <span className="text-violet-500">{text}</span>
              <span className="inline-block w-1.5 h-6 ml-1 bg-violet-500 animate-pulse"></span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, '#projects')}
                className="w-full sm:w-auto px-8 py-3.5 bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 text-center cursor-pointer"
              >
                View Projects
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="w-full sm:w-auto px-8 py-3.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 hover:border-violet-500 dark:hover:border-violet-400 text-slate-700 dark:text-slate-200 hover:text-violet-600 dark:hover:text-violet-400 font-semibold rounded-lg shadow-md transition-all duration-300 hover:-translate-y-0.5 text-center cursor-pointer"
              >
                Contact Me
              </a>
            </div>

            {/* Social profiles */}
            <div className="flex items-center justify-center lg:justify-start space-x-5 pt-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 bg-slate-100 dark:bg-slate-900 hover:bg-violet-500/10 dark:hover:bg-violet-400/10 rounded-full transition-all duration-300 hover:-translate-y-1 shadow-sm"
                aria-label="GitHub Profile"
              >
                <FaGithub size={22} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 bg-slate-100 dark:bg-slate-900 hover:bg-violet-500/10 dark:hover:bg-violet-400/10 rounded-full transition-all duration-300 hover:-translate-y-1 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-3 text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 bg-slate-100 dark:bg-slate-900 hover:bg-violet-500/10 dark:hover:bg-violet-400/10 rounded-full transition-all duration-300 hover:-translate-y-1 shadow-sm"
                aria-label="Send Email"
              >
                <FaEnvelope size={22} />
              </a>
            </div>
          </div>

          {/* Right Column: Premium Glowing Profile Image */}
          <div className="lg:col-span-5 w-full flex justify-center items-center reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="relative group w-64 h-80 sm:w-72 sm:h-[360px] select-none">
              
              {/* Rotating Gradient Aura */}
              <div 
                className="absolute inset-0 bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-cyan-500 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow"
                style={{ animationDuration: '12s' }}
              ></div>

              {/* Picture Frame */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-[6px] border-white dark:border-slate-900 shadow-2xl glass-panel sheen-container">
                <img 
                  src={profileImg} 
                  alt="Pharmullah Profile" 
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 contrast-[1.04] saturate-[1.04] brightness-[0.98]"
                />
              </div>

              {/* Floating Tech Badges around the Profile */}
              {/* React badge */}
              <div 
                className="absolute -top-3 -right-3 p-3 bg-slate-150/90 dark:bg-slate-900/90 text-sky-400 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg animate-float"
                style={{ animationDuration: '4s' }}
              >
                <FaReact size={24} className="animate-spin-slow" style={{ animationDuration: '8s' }} />
              </div>

              {/* Node.js badge */}
              <div 
                className="absolute -bottom-3 -left-3 p-3 bg-slate-150/90 dark:bg-slate-900/90 text-green-500 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg animate-float"
                style={{ animationDuration: '5s', animationDelay: '1s' }}
              >
                <FaNodeJs size={24} />
              </div>

              {/* Database SQL badge */}
              <div 
                className="absolute top-1/2 -left-6 -translate-y-1/2 p-3 bg-slate-150/90 dark:bg-slate-900/90 text-amber-500 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg animate-float"
                style={{ animationDuration: '6s', animationDelay: '2s' }}
              >
                <FaDatabase size={20} />
              </div>
              
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1.5 opacity-80 cursor-pointer hover:opacity-100 transition-opacity">
          <span className="text-xs font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400">Scroll Down</span>
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, '#about')}
            className="p-1 rounded-full border border-slate-300 dark:border-slate-800 text-slate-500 dark:text-slate-400 animate-bounce"
            aria-label="Scroll Down to About Section"
          >
            <FaChevronDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
