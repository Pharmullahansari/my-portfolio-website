import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [darkTheme, setDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Handle theme shifts
  useEffect(() => {
    const root = document.documentElement;
    if (darkTheme) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkTheme]);

  // Scroll reveal Intersection Observer logic
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.12, // Trigger when 12% of the element is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          // Unobserve to trigger animation once
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Function to find and observe unrevealed elements
    const observeNewElements = () => {
      const revealElements = document.querySelectorAll('.reveal:not(.reveal-active)');
      revealElements.forEach((el) => observer.observe(el));
    };

    // Initial observation on mount
    observeNewElements();

    // Setup MutationObserver to watch for dynamically added elements (like filtered projects)
    const mutationObserver = new MutationObserver(() => {
      observeNewElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    setDarkTheme((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      
      {/* Background Floating Anim Blobs */}
      <div className="fixed top-20 left-5 w-[450px] h-[450px] bg-violet-500/5 dark:bg-violet-500/10 rounded-full blur-3xl floating-blur pointer-events-none z-0"></div>
      <div className="fixed bottom-20 right-5 w-[500px] h-[500px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-3xl floating-blur pointer-events-none z-0" style={{ animationDelay: '-6s' }}></div>
      <div className="fixed top-1/2 left-1/3 w-[350px] h-[350px] bg-fuchsia-500/5 dark:bg-fuchsia-500/10 rounded-full blur-3xl floating-blur pointer-events-none z-0" style={{ animationDelay: '-12s' }}></div>

      {/* Sticky Navigation Bar */}
      <Navbar darkTheme={darkTheme} toggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Home / Hero Landing */}
        <Hero />

        {/* Biography & General Background */}
        <About />

        {/* Technical Skills & Domains */}
        <Skills />

        {/* Project Card Grid Showcase */}
        <Projects />

        {/* Chronological Track for Experience & Education */}
        <Timeline />

        {/* Professional Services */}
        <Services />

        {/* Contact info and Form */}
        <Contact />
      </main>

      {/* Footer and Top Scroll Actions */}
      <Footer />
    </div>
  );
}

export default App;
