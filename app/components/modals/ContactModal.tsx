'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContactForm } from '../../lib/types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage({
          type: 'ok',
          text: 'Inquiry received! Our team will reply shortly.',
        });
        setFormData({ name: '', email: '', phone: '', projectType: '', message: '' });
        setTimeout(() => {
          onClose();
          setStatusMessage(null);
        }, 2200);
      } else {
        setStatusMessage({
          type: 'err',
          text: 'Could not send message. Please try again or email ankit@zyrodev.com.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'err',
        text: 'Network error. Please check your connection and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass =
    'w-full bg-bone-elevated border border-bone-border rounded-xl px-4 py-3 text-base sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-ink transition-colors';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-ink/80 backdrop-blur-md z-50 flex items-end sm:items-center justify-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="relative w-full h-[100dvh] sm:h-auto sm:max-h-[90vh] max-w-2xl bg-bone text-ink sm:rounded-3xl border border-ink/15 shadow-2xl flex flex-col overflow-hidden z-10"
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-bone-border bg-bone flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral font-semibold mb-1">
                  Start a Project
                </p>
                <h2 id="contact-modal-title" className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
                  Get in Touch
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-secondary">
                  <a href="mailto:ankit@zyrodev.com" className="hover:text-coral transition-colors">
                    ankit@zyrodev.com
                  </a>
                  <span className="hidden sm:inline text-bone-border">|</span>
                  <a href="tel:+919431078126" className="hover:text-coral transition-colors">
                    +91 94310 78126
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 rounded-full border border-ink/15 bg-bone-elevated hover:bg-ink hover:text-bone text-ink flex items-center justify-center text-sm transition-colors flex-none"
                aria-label="Close contact modal"
              >
                ✕
              </button>
            </div>

            {/* Form Body */}
            <form
              onSubmit={handleSubmit}
              data-lenis-prevent
              className="overflow-y-auto flex-1 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
            >
              <div className="text-left">
                <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                  Your Name<span className="text-coral ml-0.5">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="Alex Rivera"
                />
              </div>

              <div className="text-left">
                <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                  Email Address<span className="text-coral ml-0.5">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="alex@company.com"
                />
              </div>

              <div className="text-left">
                <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+1 555 000 0000"
                />
              </div>

              <div className="text-left">
                <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                  Project Type<span className="text-coral ml-0.5">*</span>
                </label>
                <div className="relative">
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className={`${inputClass} appearance-none cursor-pointer pr-10`}
                  >
                    <option value="">Select a project type</option>
                    <option value="mobile-app">Mobile App Development</option>
                    <option value="web-development">Web Development</option>
                    <option value="web-and-mobile-app">Web and Mobile App Development</option>
                    <option value="ai-ml">AI/ML Solutions</option>
                    <option value="other">Other</option>
                  </select>
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink-muted text-xs"
                  >
                    ▼
                  </span>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 text-left">
                <label className="block font-sans text-xs sm:text-sm font-semibold text-ink mb-1.5">
                  Project Details<span className="text-coral ml-0.5">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={`${inputClass} resize-none leading-relaxed`}
                  placeholder="Share your goals, key features, and target timeline..."
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="col-span-1 md:col-span-2 mt-1 min-h-[48px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-sm tracking-wide shadow-[0_6px_20px_rgba(255,107,69,0.28)] transition-all disabled:opacity-50"
              >
                {isLoading ? 'Sending Inquiry...' : 'Send Request'}
              </button>

              {statusMessage && (
                <div
                  className={`col-span-1 md:col-span-2 text-center text-xs sm:text-sm font-medium py-2 px-4 rounded-xl ${
                    statusMessage.type === 'ok'
                      ? 'bg-emerald-500/10 text-emerald-800 border border-emerald-500/30'
                      : 'bg-red-500/10 text-red-800 border border-red-500/30'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
