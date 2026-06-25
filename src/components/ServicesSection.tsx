import { Calendar, Clock, BookMarked, Layers, CircleCheck } from 'lucide-react';
import { SUBJECTS } from '../data';
import { motion } from 'motion/react';

interface ServicesSectionProps {
  onEnrollClick: () => void;
}

export default function ServicesSection({ onEnrollClick }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 bg-gray-50 border-t border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="services-header">
          <span className="font-sans text-xs font-bold text-primary uppercase tracking-widest bg-primary-light text-primary px-3 py-1.5 rounded-full border border-primary/20">
            OUR TUITION PROGRAMS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight mt-5">
            Syllabus-Aligned Mathematics Focus
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-600 mt-5 text-base sm:text-lg">
            We provide structured modules fully aligned with the Malaysian Ministry of Education (KSSM) syllabus. Every lesson covers topical explanations followed by active drilling of exam-grade questions.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="services-grid">
          {SUBJECTS.map((subject, idx) => {
            const isAddMath = subject.id.includes('addmaths');
            
            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`relative bg-white border rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 ${
                  isAddMath 
                    ? 'border-gold bg-gradient-to-b from-white to-gold-light/20' 
                    : 'border-gray-150 hover:border-primary/30'
                }`}
                id={`program-card-${subject.id}`}
              >
                {/* Special Tag for Additional Maths */}
                {isAddMath && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 bg-gold text-white text-[10px] font-mono uppercase tracking-widest font-extrabold px-3 py-1 rounded-full shadow-md border border-gold-dark">
                    Highly Requested!
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded-md ${
                      subject.level === 'lower' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-indigo-100 text-indigo-800'
                    }`}>
                      {subject.level === 'lower' ? 'Lower Secondary' : 'Upper Secondary'}
                    </span>
                    <span className="text-xs font-sans text-gray-500 font-medium">Form {subject.level === 'lower' ? '1 – 3' : '4 – 5'}</span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-primary-deep mb-3">
                    {subject.name}
                  </h3>

                  <p className="font-sans text-sm text-gray-600 leading-relaxed mb-6">
                    {subject.description}
                  </p>

                  {/* Highlights Bullet points */}
                  <div className="space-y-3.5 mb-8 border-t border-gray-100 pt-6">
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <CircleCheck className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                      <span>Topical notes & SPM/UASA questions</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <CircleCheck className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                      <span>Max 15 students for personal care</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <CircleCheck className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                      <span>Weekly homework review & analysis</span>
                    </div>
                  </div>
                </div>

                {/* Pricing / CTA Section */}
                <div className="border-t border-gray-100 pt-6 mt-auto">
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="font-sans text-xs font-semibold text-gray-500">Tuition Fee</span>
                    <div className="text-right">
                      <div className="flex items-baseline justify-end gap-1">
                        <span className="font-sans text-sm font-bold text-primary-deep">RM</span>
                        <span className="font-display text-2xl font-black text-primary">25</span>
                        <span className="font-sans text-xs text-gray-500">/ Hour</span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-400 block mt-0.5">RM200 / Month (4 sessions)</span>
                    </div>
                  </div>

                  <button
                    onClick={onEnrollClick}
                    className={`w-full font-sans font-bold text-sm py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 ${
                      isAddMath
                        ? 'bg-gold hover:bg-gold-dark text-white shadow-md'
                        : 'bg-primary hover:bg-primary-dark text-white shadow-sm'
                    }`}
                  >
                    Enroll in {subject.level === 'lower' ? 'Mathematics' : isAddMath ? 'Add Maths' : 'Mathematics'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Structural Specs Row */}
        <div className="mt-16 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6 text-center" id="tuition-specs">
          <div className="flex flex-col items-center p-3">
            <div className="bg-primary/10 p-3 rounded-full text-primary mb-3">
              <Calendar className="h-6 w-6" />
            </div>
            <h4 className="font-sans text-sm font-bold text-primary-deep">Weekly Sessions</h4>
            <p className="text-xs text-gray-500 mt-1">2 hours of focused coaching every week</p>
          </div>

          <div className="flex flex-col items-center p-3 border-t md:border-t-0 md:border-l border-gray-100">
            <div className="bg-gold/10 p-3 rounded-full text-gold mb-3">
              <Clock className="h-6 w-6" />
            </div>
            <h4 className="font-sans text-sm font-bold text-primary-deep">Flexible Timing</h4>
            <p className="text-xs text-gray-500 mt-1">Weekend and evening slots available</p>
          </div>

          <div className="flex flex-col items-center p-3 border-t md:border-t-0 md:border-l border-gray-100">
            <div className="bg-primary/10 p-3 rounded-full text-primary mb-3">
              <BookMarked className="h-6 w-6" />
            </div>
            <h4 className="font-sans text-sm font-bold text-primary-deep">Free Study Materials</h4>
            <p className="text-xs text-gray-500 mt-1">Topical modules & revision booklets provided</p>
          </div>

          <div className="flex flex-col items-center p-3 border-t md:border-t-0 md:border-l border-gray-100">
            <div className="bg-gold/10 p-3 rounded-full text-gold mb-3">
              <Layers className="h-6 w-6" />
            </div>
            <h4 className="font-sans text-sm font-bold text-primary-deep">Flexible Hybrid Modes</h4>
            <p className="text-xs text-gray-500 mt-1">Attend physically or via interactive online stream</p>
          </div>
        </div>

      </div>
    </section>
  );
}
