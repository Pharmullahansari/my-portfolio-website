import React, { useState } from 'react';
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaSpinner,
  FaCheckCircle,
  FaExclamationCircle,
  FaGithub,
  FaLinkedin,
  FaRedo
} from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    _gotcha: '', // Hidden honeypot field to trap spam bots
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  // Email validation regex (RFC 5322 standard compliant basic pattern)
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  // Phone validation regex (allows optional +, country code, spaces, hyphens, parentheses)
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,20}$/;

  const validate = () => {
    const tempErrors = {};

    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      tempErrors.email = 'Please enter a valid email address';
    }

    // Phone is optional, but if provided, it must be valid
    if (formData.phone.trim() && !phoneRegex.test(formData.phone.trim())) {
      tempErrors.phone = 'Please enter a valid phone number (e.g. +91 9876543210)';
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = 'Subject is required';
    } else if (formData.subject.trim().length < 2) {
      tempErrors.subject = 'Subject must be at least 2 characters';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    // Clear server error when editing
    if (serverError) {
      setServerError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validate()) return;

    setSubmitting(true);

    try {
      // Determine API URL (supports environment variable or Vite proxy / relative path)
      const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
      const endpoint = apiBaseUrl ? `${apiBaseUrl}/api/contact` : '/api/contact';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          _gotcha: formData._gotcha,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data && data.success) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          _gotcha: '',
        });
        setErrors({});
      } else {
        // Handle server-side validation or delivery errors
        if (data && data.errors && Array.isArray(data.errors)) {
          const fieldErrors = {};
          data.errors.forEach((err) => {
            if (err.field) fieldErrors[err.field] = err.message;
          });
          setErrors(fieldErrors);
        }
        setServerError(
          data?.message || 'Unable to send message. Please verify your details or try again later.'
        );
      }
    } catch (err) {
      console.error('[Contact Form Error]', err);
      setServerError(
        'Unable to connect to the server. Please check your internet connection or email me directly at ' +
          personalInfo.email
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSuccess = () => {
    setSuccess(false);
    setServerError('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      _gotcha: '',
    });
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
                    Thank you for reaching out. Your message has been safely received and delivered to my inbox. I will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetSuccess}
                    className="mt-4 flex items-center gap-2 px-5 py-2.5 bg-violet-600/10 hover:bg-violet-600/20 text-violet-600 dark:text-violet-400 font-semibold rounded-lg text-sm transition-all duration-200 cursor-pointer"
                  >
                    <FaRedo size={12} /> Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col justify-between" noValidate>
                  
                  {/* Honeypot Spam Trap (Hidden from genuine visitors) */}
                  <div style={{ display: 'none', position: 'absolute', left: '-9999px' }} aria-hidden="true">
                    <label htmlFor="_gotcha">Leave this field blank</label>
                    <input
                      type="text"
                      name="_gotcha"
                      id="_gotcha"
                      value={formData._gotcha}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Server Error Alert Banner */}
                  {serverError && (
                    <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-sm flex items-start gap-3 animate-fade-in">
                      <FaExclamationCircle className="mt-0.5 shrink-0" size={16} />
                      <div className="flex-1 font-medium">{serverError}</div>
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Name Input */}
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Your Name <span className="text-violet-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={submitting}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${
                          errors.name ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.name}</p>}
                    </div>

                    {/* Email Input */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Your Email <span className="text-violet-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={submitting}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${
                          errors.email ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.email}</p>}
                    </div>

                    {/* Phone Input (Optional) */}
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label htmlFor="phone" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                          Phone Number
                        </label>
                        <span className="text-[11px] text-slate-400 dark:text-slate-500 font-normal">Optional</span>
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={submitting}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${
                          errors.phone ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="+91 98765 43210"
                      />
                      {errors.phone && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.phone}</p>}
                    </div>

                    {/* Subject Input */}
                    <div>
                      <label htmlFor="subject" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Subject <span className="text-violet-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="subject"
                        id="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        disabled={submitting}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${
                          errors.subject ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="Project Partnership Inquiry"
                      />
                      {errors.subject && <p className="text-rose-500 text-xs mt-1 font-medium">{errors.subject}</p>}
                    </div>

                    {/* Message Box */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Message <span className="text-violet-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        disabled={submitting}
                        className={`w-full px-4 py-3 rounded-lg border bg-white/50 dark:bg-slate-900/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${
                          errors.message ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : 'border-slate-200 dark:border-slate-800'
                        }`}
                        placeholder="Hello, I would like to discuss a project..."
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
                        <FaSpinner className="animate-spin" /> Sending Message...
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
