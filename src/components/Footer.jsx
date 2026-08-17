import React, { useState, useEffect } from 'react';
import { FaChevronUp, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 400) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">

        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollToTop(); }}
          className="inline-block font-display font-bold text-xl tracking-tight text-slate-800 dark:text-slate-100 hover:scale-105 transition-transform"
        >
          <span className="text-violet-500">&lt;</span>
          <span>Pharmullah Ansari</span>
          <span className="text-violet-500"> /&gt;</span>
        </a>

        {/* Social Icons */}
        <div className="flex justify-center space-x-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 dark:text-slate-400 hover:text-violet-500 transition-colors"
            aria-label="GitHub Profile"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 dark:text-slate-400 hover:text-violet-500 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-slate-500 dark:text-slate-400 hover:text-violet-500 transition-colors"
            aria-label="Send Email"
          >
            <FaEnvelope size={18} />
          </a>
        </div>

        {/* Divider */}
        <div className="w-1/4 h-[1px] bg-slate-200 dark:border-slate-800 mx-auto"></div>

        {/* Copyright info */}
        <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-450">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Built with React, Vite, & Tailwind CSS. All rights reserved.
        </p>
      </div>

      {/* Floating Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3 rounded-full bg-violet-600 dark:bg-violet-500 text-white shadow-lg cursor-pointer hover:bg-violet-750 dark:hover:bg-violet-600 transition-all duration-300 hover:-translate-y-1 z-40 ${showScroll
          ? 'opacity-100 translate-y-0 visible scale-100'
          : 'opacity-0 translate-y-4 invisible scale-50'
          }`}
        aria-label="Scroll back to top"
      >
        <FaChevronUp size={16} />
      </button>
    </footer>
  );
};

export default Footer;
