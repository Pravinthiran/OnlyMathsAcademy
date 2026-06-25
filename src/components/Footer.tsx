import React from 'react';
import { BookOpen, Instagram, Facebook, Youtube, PhoneCall } from 'lucide-react';

interface FooterProps {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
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
    <footer className="bg-primary-deep text-white border-t border-white/5 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Branding */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-primary p-2 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="font-display text-lg font-bold text-white tracking-tight block">
                  ONLY MATHS ACADEMY
                </span>
                <span className="text-[10px] font-semibold text-gold tracking-widest uppercase block mt-0.5">
                  Mathematics Specialisation
                </span>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-sm">
              Premium, KSSM-aligned mathematics tuition for secondary students in Malaysia. Helping Form 1 to Form 5 students master algebra, geometry, calculus, and mathematical reasoning at affordable RM25/hr rates.
            </p>

            {/* Social media icons */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-gold text-gray-300 transition-colors duration-200" aria-label="Facebook">
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-gold text-gray-300 transition-colors duration-200" aria-label="Instagram">
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 hover:text-gold text-gray-300 transition-colors duration-200" aria-label="YouTube">
                <Youtube className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-bold text-gold uppercase tracking-wider">Tuition Levels</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-gold transition-colors duration-150">
                  Form 1 Mathematics
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-gold transition-colors duration-150">
                  Form 2 Mathematics
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-gold transition-colors duration-150">
                  Form 3 Mathematics
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-gold transition-colors duration-150">
                  Form 4 Core & Add Maths
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-gold transition-colors duration-150">
                  Form 5 Core & Add Maths (SPM)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-sm font-bold text-gold uppercase tracking-wider">Quick Enquiries</h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Have questions regarding class timetables, fee packages, or physical center location? Speak to Cikgu now.
            </p>
            <button
              onClick={onContactClick}
              className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-sans font-bold text-xs py-3 px-5 rounded-lg transition-all duration-200 shadow-md flex items-center justify-center gap-2 border border-white/5 cursor-pointer"
            >
              <PhoneCall className="h-4 w-4 text-gold-hover" />
              WhatsApp Cikgu Now
            </button>
          </div>

        </div>

        {/* Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-4">
          <div>
            &copy; {currentYear} Only Maths Academy. All rights reserved. Registered Tuition Center in Malaysia.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors duration-150">Terms of Service</a>
            <span className="text-gray-600">|</span>
            <a href="#" className="hover:text-white transition-colors duration-150">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
