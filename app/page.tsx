'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLenis } from './hooks/useLenis';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import StatsScroll from './components/StatsScroll';
import MobileSection from './components/sections/MobileSection';
import WebSection from './components/sections/WebSection';
import AISection from './components/sections/AISection';
import OurProducts from './components/sections/OurProducts';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ContactModal from './components/modals/ContactModal';
import AboutModal from './components/modals/AboutModal';
import BookMeetingModal from './components/modals/BookMeetingModal';
import PortfolioModal from './components/modals/PortfolioModal';
import ZyroBot from './components/ZyroBot';

export default function HomePage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (activeModal) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModal, lenis]);

  const openModal = (modalName: string) => {
    setActiveModal(modalName);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bone relative">
      {/* Navigation */}
      <Navigation onOpenModal={openModal} onScrollToSection={scrollToSection} />

      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Stats Scroll Section */}
      <section id="stats">
        <StatsScroll />
      </section>

      {/* Mobile App Section */}
      <section id="mobile">
        <MobileSection />
      </section>

      {/* Web Development Section */}
      <section id="web">
        <WebSection onOpenPortfolio={() => openModal('portfolio')} />
      </section>

      {/* AI/ML Section */}
      <section id="ai">
        <AISection />
      </section>

      {/* Our Products Section */}
      <section id="products">
        <OurProducts />
      </section>

      {/* Bilingual Client Testimonials Section */}
      <TestimonialsSection />

      {/* Footer */}
      <footer className="bg-ink text-bone py-14 sm:py-16 px-4 sm:px-6 lg:px-10 border-t border-white/10 relative z-10">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-bone mb-4">
              Ready to build something amazing?
            </h3>
            <p className="text-bone/70 mb-7 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Let&apos;s collaborate and bring your digital vision to life. From concept to deployment,
              we&apos;re here to make your ideas reality.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3.5">
              <button
                type="button"
                onClick={() => openModal('contact')}
                className="w-full sm:w-auto bg-coral hover:bg-coral-hover text-ink px-7 py-3 min-h-[46px] rounded-full text-sm font-semibold shadow-[0_6px_20px_rgba(255,107,69,0.28)] transition-all duration-200 select-none"
              >
                Start a Project
              </button>
              <button
                type="button"
                onClick={() => openModal('portfolio')}
                className="w-full sm:w-auto bg-transparent border border-white/25 text-bone px-7 py-3 min-h-[46px] rounded-full text-sm font-semibold hover:border-coral hover:text-coral transition-all duration-200 select-none"
              >
                Our Portfolio
              </button>
              <button
                type="button"
                onClick={() => openModal('meeting')}
                className="w-full sm:w-auto bg-transparent border border-white/25 text-bone px-7 py-3 min-h-[46px] rounded-full text-sm font-semibold hover:border-coral hover:text-coral transition-all duration-200 select-none"
              >
                Book a Call
              </button>
            </div>
          </div>

          <div className="flex justify-center mb-10">
            <a
              href="mailto:ankit@zyrodev.com"
              className="text-bone/75 hover:text-coral transition-colors duration-200 flex items-center gap-2 font-mono text-sm"
            >
              <svg className="w-4 h-4 text-coral" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              ankit@zyrodev.com
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pt-10 border-t border-white/10 text-sm">
            <div className="col-span-2 flex flex-col text-left">
              <h4 className="text-bone font-bold text-base mb-3 select-none">Zyrodev</h4>
              <p className="text-bone/65 text-sm leading-relaxed max-w-sm">
                Engineering Digital Realities through innovative web, mobile, and AI/ML solutions. Operating from IIT Madras, Chennai, India.
              </p>
            </div>

            <div className="flex flex-col text-left">
              <h4 className="text-bone font-semibold mb-3 select-none">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#mobile" className="text-bone/65 hover:text-coral transition-colors">
                    Mobile App Development
                  </a>
                </li>
                <li>
                  <a href="#web" className="text-bone/65 hover:text-coral transition-colors">
                    Web Development
                  </a>
                </li>
                <li>
                  <a href="#ai" className="text-bone/65 hover:text-coral transition-colors">
                    AI/ML Solutions
                  </a>
                </li>
                <li>
                  <a href="#products" className="text-bone/65 hover:text-coral transition-colors">
                    Our Products
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col text-left">
              <h4 className="text-bone font-semibold mb-3 select-none">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => openModal('portfolio')}
                    className="text-bone/65 hover:text-coral transition-colors text-left"
                  >
                    Portfolio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal('about')}
                    className="text-bone/65 hover:text-coral transition-colors text-left"
                  >
                    About Team
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal('contact')}
                    className="text-bone/65 hover:text-coral transition-colors text-left"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col text-left">
              <h4 className="text-bone font-semibold mb-3 select-none">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/privacy-policy" className="text-bone/65 hover:text-coral transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="text-bone/65 hover:text-coral transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 text-center">
            <p className="text-bone/50 text-xs font-mono">
              © {new Date().getFullYear()} Zyrodev. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Side Assistant Bot */}
      <ZyroBot onBookCall={() => openModal('meeting')} />

      {/* Modals */}
      <ContactModal isOpen={activeModal === 'contact'} onClose={closeModal} />
      <AboutModal isOpen={activeModal === 'about'} onClose={closeModal} />
      <BookMeetingModal isOpen={activeModal === 'meeting'} onClose={closeModal} />
      <PortfolioModal
        isOpen={activeModal === 'portfolio'}
        onClose={closeModal}
        onOpenContact={() => openModal('contact')}
      />
    </div>
  );
}
