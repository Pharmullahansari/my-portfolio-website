import React, { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaSpinner, FaCheckCircle, FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // Simulate sending email via service api
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      // Clear success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative grid-bg">
      {/* Glow Blur effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            Contact <span className="text-violet-500">Me</span>
          </h2>
          <div className="w-16 h-1 bg-violet-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 font-sans text-slate-600 dark:text-slate-400 text-lg">
            Feel free to get in touch. I am open to discussing full-time roles, freelance projects, or internships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 reveal">
            
            {/* Location Card */}
            <div className="glass-panel p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4 hover-glow">
              <div className="p-3 bg-violet-500/10 text-violet-500 rounded-lg">
                <FaMapMarkerAlt size={22} />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-slate-850 dark:text-slate-200">Location</h3>
                <p className="font-sans text-sm text-slate-600 dark:text-slate-400">{personalInfo.location}</p>
              </div>
            </div>

            {/* Email Card */}
            <a 
              href={`mailto:${personalInfo.email}`} 
              className="glass-panel p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center space-x-4 hover:border-violet-500 transition-colors group hover-glow"
            >
              <div className="p-3 bg-violet-500/10 text-violet-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <FaEnvelope size={22} />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-slate-850 dark:text-slate-200">Email Me</h3>
                <p className="font-sans text-sm text-slate-600 dark:text-slate-400">{personalInfo.email}</p>
              </div>
            </a>

            {/* Connect on Socials Card */}
            <div className="glass-panel p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex-1 flex flex-col justify-center space-y-4 hover-glow">
              <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-200">Connect Elsewhere</h3>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Reach out on professional directories or review source repositories directly on GitHub.
              </p>
              
              <div className="flex gap-4 pt-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs sm:text-sm font-semibold hover:border-violet-500 hover:text-violet-500 transition-all duration-300 shadow-sm"
                >
                  <FaGithub size={16} /> GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs sm:text-sm font-semibold hover:border-violet-500 hover:text-violet-500 transition-all duration-300 shadow-sm"
                >
                  <FaLinkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7 reveal" style={{ transitionDelay: '0.15s' }}>
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 h-full flex flex-col justify-between">
              
              {success ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4 flex-1">
                  <FaCheckCircle size={56} className="text-emerald-500 animate-bounce" />
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-850 dark:text-slate-200">
                    Message Sent Successfully!
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                    Thank you for reaching out. Your message has been sent successfully. I will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Name Input */}
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 ${
                          errors.name ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.name}</p>}
                    </div>

                    {/* Email Input */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 ${
                          errors.email ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.email}</p>}
                    </div>

                    {/* Subject Input */}
                    <div>
                      <label htmlFor="subject" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        id="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 ${
                          errors.subject ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="Project Partnership Inquiry"
                      />
                      {errors.subject && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.subject}</p>}
                    </div>

                    {/* Message Box */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Message
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 ${
                          errors.message ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="Hello, I would like to discuss..."
                      />
                      {errors.message && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.message}</p>}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-violet-600 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <FaSpinner className="animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane size={14} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
