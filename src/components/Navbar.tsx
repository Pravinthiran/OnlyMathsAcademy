import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Tuition Program', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Fee Estimator', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Maths Quiz', href: '#quiz' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-md border-b border-gray-100 py-3'
          : 'bg-white/95 md:bg-transparent md:backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2.5 focus:outline-none"
            id="nav-logo"
          >
            <div className="bg-primary hover:bg-primary-dark transition-colors duration-300 p-2 rounded-lg flex items-center justify-center shadow-md">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="font-display text-lg sm:text-xl font-bold text-primary-deep tracking-tight block leading-none">
                ONLY MATHS
              </span>
              <span className="font-sans text-[10px] sm:text-xs font-semibold text-gold tracking-widest uppercase block mt-0.5">
                Academy • Form 1-5
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-sm font-medium text-gray-700 hover:text-primary transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Call to Action Button */}
          <div className="hidden sm:block">
            <button
              onClick={onContactClick}
              className="font-sans font-semibold text-sm bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 border border-primary-light"
              id="nav-cta-btn"
            >
              <PhoneCall className="h-4 w-4 text-gold-hover" />
              WhatsApp Cikgu
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none p-1.5"
              id="mobile-menu-toggle"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-b border-gray-200 overflow-hidden"
            id="mobile-nav-drawer"
          >
            <div className="px-4 pt-2 pb-6 space-y-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-3 py-2.5 rounded-md font-sans text-base font-semibold text-gray-700 hover:bg-primary-light hover:text-primary transition-colors duration-150"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-100 flex flex-col gap-3">
                <div className="px-3 flex items-center justify-between text-xs text-gray-500 font-mono">
                  <span>Rate: RM25/hr</span>
                  <span>Malaysia KSSM Format</span>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onContactClick();
                  }}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-sans font-bold py-3 px-4 rounded-lg shadow-md flex items-center justify-center gap-2"
                >
                  <PhoneCall className="h-5 w-5 text-gold-hover" />
                  Enroll Now via WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
