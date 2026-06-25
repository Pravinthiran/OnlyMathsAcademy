import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onCtaClick: () => void;
  onExploreClick: () => void;
}

export default function HeroSection({ onCtaClick, onExploreClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-primary-light via-white to-white"
    >
      {/* Decorative math symbol backgrounds */}
      <div className="absolute top-12 left-6 opacity-5 pointer-events-none select-none text-primary font-mono text-5xl md:text-7xl font-bold hidden sm:block">
        f(x) = ax² + bx + c
      </div>
      <div className="absolute top-1/2 right-12 opacity-5 pointer-events-none select-none text-gold font-mono text-6xl md:text-8xl font-bold hidden sm:block">
        ∑ x_i
      </div>
      <div className="absolute bottom-6 left-12 opacity-5 pointer-events-none select-none text-primary-dark font-mono text-4xl md:text-6xl font-bold hidden sm:block">
        dy/dx
      </div>
      <div className="absolute top-1/4 right-1/3 opacity-[0.03] pointer-events-none select-none text-primary font-mono text-9xl font-bold hidden sm:block">
        π
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Text Column - Styled as the signature white card with border-l-8 */}
          <div className="lg:col-span-7 flex">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full bg-white rounded-3xl p-6 sm:p-10 shadow-sm border-l-8 border-primary flex flex-col justify-center relative overflow-hidden"
              id="hero-main-card"
            >
              {/* Top Right custom quarter circle decorative */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light rounded-bl-full opacity-60 pointer-events-none" />

              <div className="relative z-10">
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gold-light text-gold-dark font-sans text-xs sm:text-sm font-bold mb-4 uppercase tracking-widest"
                  id="hero-badge"
                >
                  <Sparkles className="h-4 w-4 text-gold" />
                  Registration Open (June 2026)
                </div>

                <h1
                  className="font-display text-3xl sm:text-5xl md:text-6xl font-black text-primary-deep tracking-tight leading-none mb-4"
                  id="hero-headline"
                >
                  Master Mathematics <br />
                  <span className="text-gold">With Confidence.</span>
                </h1>

                <p
                  className="font-sans text-base sm:text-lg text-gray-600 max-w-xl mb-8 font-normal leading-relaxed"
                  id="hero-subtext"
                >
                  Expertly designed tuition for <span className="font-semibold text-primary-deep">Form 1 – Form 5 students</span> across Malaysia. Simplify complex concepts, build lifelong analytical confidence, and ace your exams.
                </p>

                <div
                  className="flex flex-col sm:flex-row gap-4 justify-start"
                  id="hero-actions"
                >
                  <button
                    onClick={onCtaClick}
                    className="font-sans font-bold text-base bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-primary-light flex items-center justify-center gap-2 group border border-primary-light"
                  >
                    Enroll Now
                    <ArrowRight className="h-5 w-5 text-gold-hover transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                  
                  <button
                    onClick={onExploreClick}
                    className="font-sans font-bold text-base border-2 border-primary text-primary hover:bg-primary-light/45 px-8 py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Learn More & Estimator
                  </button>
                </div>

                {/* Quick trust bullet points */}
                <div className="mt-10 grid grid-cols-2 gap-4 max-w-md border-t border-gray-100 pt-6">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-gold flex-shrink-0" />
                    <span>Malaysian KSSM Syllabus</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-gold flex-shrink-0" />
                    <span>Small Group Tutoring</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-gold flex-shrink-0" />
                    <span>Affordable: RM25/hr</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-gold flex-shrink-0" />
                    <span>UASA & SPM Focused</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Graphic / Interactive Card Column - Styled matching the Amber Gold rate card of Vibrant Palette */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="hero-graphics">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-gold rounded-3xl p-8 shadow-lg flex flex-col justify-between text-primary-dark relative flex-1 border border-gold-dark/20"
            >
              <div className="absolute -top-4 -right-4 bg-white p-2.5 rounded-full shadow-md border border-gray-100">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-black text-lg shadow-sm">%</div>
              </div>

              <div className="mb-6">
                <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-primary-dark">Elite Tuition Rates</h2>
                <p className="text-primary-dark/80 font-semibold font-sans text-sm sm:text-base mt-1">The most affordable quality education in Malaysia</p>
              </div>

              <div className="bg-white/20 rounded-2xl p-5 mb-6 backdrop-blur-xs border border-white/30">
                <div className="flex items-end gap-1.5 text-primary-dark">
                  <span className="font-display text-5xl sm:text-6xl font-black leading-none">RM25</span>
                  <span className="font-sans text-xl font-extrabold pb-1">/ hour</span>
                </div>
                <p className="text-xs font-bold text-primary-dark/90 mt-2 italic">*Recommended structure: 2 Hours Per Week (RM200/month)</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-primary-dark/10">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-md flex items-center justify-center font-bold text-xs shadow-xs">✓</div>
                  <span className="text-sm font-bold text-primary-dark">Form 1 – Form 5 KSSM Format</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-md flex items-center justify-center font-bold text-xs shadow-xs">✓</div>
                  <span className="text-sm font-bold text-primary-dark">Personalized Step-by-Step Guidance</span>
                </div>
              </div>
            </motion.div>

            {/* Sub text-rate secondary trust block */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-primary rounded-3xl p-6 text-white shadow-lg flex items-center justify-between gap-4"
            >
              <div>
                <h4 className="font-sans font-bold text-sm text-gold">Grade Guarantee Guarantee</h4>
                <p className="text-xs text-white/85 mt-1">Struggling with Algebra? Jump 2 grades in 1 term.</p>
              </div>
              <div className="bg-white/10 p-2.5 rounded-xl border border-white/20 text-gold font-bold text-xs uppercase tracking-wider whitespace-nowrap">
                UASA & SPM
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
