import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import MathQuizSection from './components/MathQuizSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { MessageSquareCode, Sparkles, ChevronDown, CheckCircle, GraduationCap, Percent, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [prefilledLevel, setPrefilledLevel] = useState<string>('Form 4');
  const [prefilledSubjects, setPrefilledSubjects] = useState<string[]>(['Mathematics']);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Smooth scroll utility helper
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // nav offset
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

  const handleEnrollPrefill = (level: string, subjects: string[]) => {
    setPrefilledLevel(level);
    setPrefilledSubjects(subjects);
    scrollToSection('#contact');
  };

  const toggleFaq = (idx: number) => {
    if (openFaqIndex === idx) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(idx);
    }
  };

  const faqs = [
    {
      q: 'Which school syllabus format is taught at Only Maths Academy?',
      a: 'We teach strictly according to the latest Malaysian Ministry of Education (KPM) Kurikulum Standard Sekolah Menengah (KSSM) syllabus. This ensures all our lessons align perfectly with what students learn in school, directly preparing them for their school examinations (UASA) and SPM.'
    },
    {
      q: 'How does the RM25 per hour billing system work?',
      a: 'Billing is direct and straightforward. Classes are conducted weekly in 2-hour sessions (equivalent to RM50 per session). Across an average month of 4 weeks, the total fee is RM200 per month for a single subject. There are no hidden material fees, registration fees, or complex deposit contracts.'
    },
    {
      q: 'Do you offer online classes, or only physical tuition?',
      a: 'We offer hybrid learning! Students can attend physically at our learning center in Petaling Jaya, Selangor, or participate via our high-definition interactive online live-stream which includes screen-shared digital whiteboard and live feedback.'
    },
    {
      q: 'What is the maximum student capacity per class?',
      a: 'To guarantee personalized guidance, we limit our physical and online class batches to a maximum of 15 students. This allows Cikgu to review draft equations, monitor understanding, and provide immediate step-by-step corrections.'
    },
    {
      q: 'Can students ask for help with their school homework outside class hours?',
      a: 'Yes, absolutely! All registered students get direct access to Cikgu on WhatsApp. If a student gets stuck on a mathematical equation at night, they can snap a photo of the question and get a visual step-by-step guidance explanation.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 selection:bg-gold/30 selection:text-primary-deep overflow-x-hidden">
      
      {/* Top Navigation */}
      <Navbar onContactClick={() => scrollToSection('#contact')} />

      {/* Hero Section */}
      <HeroSection
        onCtaClick={() => scrollToSection('#contact')}
        onExploreClick={() => scrollToSection('#pricing')}
      />

      {/* About Section */}
      <AboutSection />

      {/* Services / Programs Section */}
      <ServicesSection onEnrollClick={() => scrollToSection('#contact')} />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Interactive Pricing Estimator Section */}
      <PricingSection onEnrollClick={handleEnrollPrefill} />

      {/* Academic Diagnostic Quiz */}
      <MathQuizSection onContactClick={() => scrollToSection('#contact')} />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Section with Malaysian Secondary Context */}
      <section className="py-20 bg-white border-t border-gray-150">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-14" id="faq-header">
            <span className="font-sans text-xs font-bold text-gold uppercase tracking-widest">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-deep tracking-tight mt-3">
              Answers to Your Tuition Enquiries
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-4" id="faq-accordion-list">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-gray-150 rounded-xl overflow-hidden bg-gray-50 transition-colors duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-sans font-bold text-sm sm:text-base text-primary-deep hover:text-primary transition-colors flex justify-between items-center gap-4 cursor-pointer"
                  id={`faq-btn-${idx}`}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-gold flex-shrink-0 transition-transform duration-300 ${
                      openFaqIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                <AnimatePresence initial={false}>
                  {openFaqIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 text-xs sm:text-sm text-gray-600 leading-relaxed font-sans border-t border-gray-100 bg-white">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Form Intake Section */}
      <ContactSection
        prefilledLevel={prefilledLevel}
        prefilledSubjects={prefilledSubjects}
      />

      {/* Footer */}
      <Footer onContactClick={() => scrollToSection('#contact')} />

      {/* Floating Sticky Conversion Badge */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <a
          href="https://api.whatsapp.com/send?phone=601140083946&text=Hello%20Only%20Maths%20Academy!%20I%20am%20interested%20to%20register%20my%20child%20for%20mathematics%20tuition."
          target="_blank"
          rel="noreferrer"
          className="bg-green-600 hover:bg-green-700 text-white font-sans font-bold text-xs py-3 px-4 rounded-full shadow-lg flex items-center gap-2 border border-green-500 hover:scale-105 transition-all duration-200"
          id="floating-whatsapp-badge"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          Chat with Cikgu (WhatsApp)
        </a>
      </div>

    </div>
  );
}
