import React, { useState } from 'react';
import { Quote, ArrowRight, UserCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function TestimonialsSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Student' | 'Parent'>('All');

  const filteredList = TESTIMONIALS.filter((t) => {
    if (activeFilter === 'All') return true;
    return t.role === activeFilter;
  });

  return (
    <section id="testimonials" className="py-20 bg-gray-50 border-t border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="testimonials-header">
          <span className="font-sans text-xs font-bold text-gold uppercase tracking-widest bg-gold-light px-3 py-1.5 rounded border border-gold/30">
            STUDENT SUCCESS STORIES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight mt-5">
            Real Grade Transformations
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-600 mt-5 text-base sm:text-lg">
            Read how our students went from failing algebraic principles to scoring top honors in their examinations. These are real results from everyday secondary students in Malaysia.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center gap-3 mb-10" id="testimonial-filters">
          {(['All', 'Student', 'Parent'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                activeFilter === filter
                  ? 'bg-primary border-primary text-white shadow-sm'
                  : 'bg-white border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-900'
              }`}
            >
              {filter === 'All' ? 'All Reviews' : filter === 'Student' ? 'Students Feedback' : 'Parents Feedback'}
            </button>
          ))}
        </div>

        {/* Testimonials Grid Container with exit/enter transitions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[300px]" id="testimonials-grid">
          <AnimatePresence mode="popLayout">
            {filteredList.map((t) => (
              <motion.div
                layout
                key={t.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs hover:border-primary/20 transition-all duration-300 relative"
                id={`testimonial-card-${t.id}`}
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-primary-light/40 pointer-events-none">
                  <Quote className="h-10 w-10 text-primary/10" />
                </div>

                <div>
                  {/* Before / After Grade Badges */}
                  <div className="flex items-center gap-2 mb-6">
                    <span className="bg-red-50 text-red-700 font-mono text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded border border-red-100">
                      Before: {t.gradeBefore}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                    <span className="bg-green-50 text-green-700 font-mono text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded border border-green-100 flex items-center gap-1">
                      After: {t.gradeAfter}
                    </span>
                  </div>

                  <p className="font-sans text-sm sm:text-base text-gray-600 italic leading-relaxed mb-6">
                    "{t.text}"
                  </p>
                </div>

                {/* Profile detail */}
                <div className="border-t border-gray-200 pt-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-extrabold text-primary-deep">{t.name}</h4>
                    <p className="font-sans text-xs text-gray-500 font-medium flex items-center gap-1.5 mt-0.5">
                      <UserCheck className="h-3 w-3 text-gold" />
                      {t.level} {t.school ? `• ${t.school}` : ''}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
