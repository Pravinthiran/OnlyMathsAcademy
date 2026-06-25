import React, { useState } from 'react';
import { Calculator, Check, Phone, Percent, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface PricingSectionProps {
  onEnrollClick: (level: string, selectedSubjects: string[]) => void;
}

export default function PricingSection({ onEnrollClick }: PricingSectionProps) {
  const [formLevel, setFormLevel] = useState<'lower' | 'upper'>('upper');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['Mathematics']);

  // lower secondary only has "Mathematics"
  // upper secondary can have "Mathematics", "Additional Mathematics", or both.
  const handleLevelChange = (level: 'lower' | 'upper') => {
    setFormLevel(level);
    if (level === 'lower') {
      setSelectedSubjects(['Mathematics']);
    } else {
      setSelectedSubjects(['Mathematics']);
    }
  };

  const handleSubjectToggle = (subject: string) => {
    if (formLevel === 'lower') return; // only Mathematics is available
    if (selectedSubjects.includes(subject)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects(selectedSubjects.filter((s) => s !== subject));
      }
    } else {
      setSelectedSubjects([...selectedSubjects, subject]);
    }
  };

  // Pricing Logic
  const HOURLY_RATE = 25; // RM25 / hr
  const HOURS_PER_WEEK_PER_SUBJECT = 2; // 2 hours
  const WEEKS_PER_MONTH = 4; // average weeks per month

  const hoursPerSubjectMonthly = HOURS_PER_WEEK_PER_SUBJECT * WEEKS_PER_MONTH; // 8 hrs
  const baseMonthlyPerSubject = hoursPerSubjectMonthly * HOURLY_RATE; // RM200

  const totalSubjects = selectedSubjects.length;
  const totalBaseMonthly = baseMonthlyPerSubject * totalSubjects;

  // Apply a 10% discount if they take 2 subjects (Upper Secondary Mathematics + Add Maths)
  const discountRate = totalSubjects >= 2 ? 0.1 : 0;
  const discountAmount = totalBaseMonthly * discountRate;
  const finalMonthlyFee = totalBaseMonthly - discountAmount;

  return (
    <section id="pricing" className="py-20 bg-gray-50 border-t border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="pricing-header">
          <span className="font-sans text-xs font-bold text-primary uppercase tracking-widest bg-primary-light text-primary px-3 py-1.5 rounded-full border border-primary/20">
            FLEXIBLE & TRANSPARENT PRICING
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight mt-5">
            Affordable Rates with Zero Hidden Fees
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-600 mt-5 text-base sm:text-lg">
            We believe premium quality education should remain accessible. We run an honest hourly-rate structure so parents know exactly what they are paying for.
          </p>
        </div>

        {/* Pricing Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Estimator tool */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-150 p-6 sm:p-8 shadow-sm flex flex-col justify-between" id="fee-calculator-card">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <Calculator className="h-6 w-6 text-primary" />
                <h3 className="font-display text-xl font-bold text-primary-deep">Interactive Fee Estimator</h3>
              </div>

              {/* Step 1: Select Student Form Level */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-primary-deep mb-3 font-sans">
                  Step 1: Select Secondary Level
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleLevelChange('lower')}
                    className={`py-3 px-4 rounded-xl font-sans text-sm font-semibold border transition-all duration-200 ${
                      formLevel === 'lower'
                        ? 'bg-primary border-primary text-white shadow-sm'
                        : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    Lower Secondary (Form 1 - 3)
                  </button>
                  <button
                    onClick={() => handleLevelChange('upper')}
                    className={`py-3 px-4 rounded-xl font-sans text-sm font-semibold border transition-all duration-200 ${
                      formLevel === 'upper'
                        ? 'bg-primary border-primary text-white shadow-sm'
                        : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    Upper Secondary (Form 4 - 5)
                  </button>
                </div>
              </div>

              {/* Step 2: Choose Subjects */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-primary-deep mb-3 font-sans">
                  Step 2: Choose Subjects
                </label>
                
                {formLevel === 'lower' ? (
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-150 flex items-center justify-between">
                    <div>
                      <span className="font-sans text-sm font-bold text-primary-deep block">Mathematics (KSSM)</span>
                      <span className="font-sans text-xs text-gray-500">Includes core arithmetic, algebra, geometry, statistics.</span>
                    </div>
                    <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => handleSubjectToggle('Mathematics')}
                      className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-200 ${
                        selectedSubjects.includes('Mathematics')
                          ? 'border-primary bg-primary-light/40'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div>
                        <span className="font-sans text-sm font-bold text-primary-deep block">KSSM Core Mathematics</span>
                        <span className="font-sans text-xs text-gray-500">Core algebra, probability, matrices, reasoning, and SPM formats.</span>
                      </div>
                      <div className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                        selectedSubjects.includes('Mathematics')
                          ? 'bg-primary border-primary text-white'
                          : 'border-gray-300'
                      }`}>
                        {selectedSubjects.includes('Mathematics') && <Check className="h-3 w-3 stroke-[3]" />}
                      </div>
                    </button>

                    <button
                      onClick={() => handleSubjectToggle('Additional Mathematics')}
                      className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all duration-200 ${
                        selectedSubjects.includes('Additional Mathematics')
                          ? 'border-gold bg-gold-light/40'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div>
                        <span className="font-sans text-sm font-bold text-primary-deep block">KSSM Additional Mathematics</span>
                        <span className="font-sans text-xs text-gray-500">Advanced differentiation, integration, quadratic functions, vectors.</span>
                      </div>
                      <div className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                        selectedSubjects.includes('Additional Mathematics')
                          ? 'bg-gold border-gold text-white'
                          : 'border-gray-300'
                      }`}>
                        {selectedSubjects.includes('Additional Mathematics') && <Check className="h-3 w-3 stroke-[3]" />}
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: Bundle Promo Note */}
            <div className="mt-6 pt-5 border-t border-gray-100 bg-gold-light/20 p-4 rounded-xl border border-gold/20 flex gap-3.5 items-start">
              <Percent className="h-5 w-5 text-gold-dark mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-sans text-xs font-bold text-gold-dark uppercase tracking-wider">Multi-Subject Package Discount</h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Enroll in both Core Maths and Additional Mathematics to unlock a <span className="font-bold text-primary-deep">10% overall monthly package discount</span> automatically!
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Statement Breakdown Receipt */}
          <div className="lg:col-span-5 bg-primary-deep text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden" id="tuition-receipt-card">
            {/* watermark circle */}
            <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-white/[0.02] pointer-events-none" />

            <div>
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Monthly Invoice Estimate</h3>
                  <p className="text-[10px] font-mono text-gray-300 uppercase tracking-wider">Only Maths Academy</p>
                </div>
                <div className="bg-white/10 border border-white/20 text-gold-hover text-[10px] font-mono px-2.5 py-1 rounded">
                  ESTIMATE ONLY
                </div>
              </div>

              {/* Invoice lines */}
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-mono text-gray-300">
                  <span>Syllabus Format</span>
                  <span className="text-white font-sans font-semibold">Malaysia KSSM</span>
                </div>
                <div className="flex justify-between text-xs font-mono text-gray-300">
                  <span>Rate / Hour</span>
                  <span className="text-white font-sans font-semibold">RM 25.00</span>
                </div>
                <div className="flex justify-between text-xs font-mono text-gray-300">
                  <span>Class Hours / Subject</span>
                  <span className="text-white font-sans font-semibold">2 hrs / Week (8 hrs / mth)</span>
                </div>
                <div className="flex justify-between text-xs font-mono text-gray-300">
                  <span>Active Subjects</span>
                  <span className="text-white font-sans font-semibold">{totalSubjects} subject(s)</span>
                </div>

                {/* Subject List tags */}
                <div className="bg-white/5 rounded-xl p-3.5 space-y-2 border border-white/[0.06]">
                  {selectedSubjects.map((sub, i) => (
                    <div key={i} className="flex justify-between text-xs font-sans">
                      <span className="text-gray-200">✓ {sub}</span>
                      <span className="font-mono text-gray-300">RM 200.00 / mth</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <div className="flex justify-between text-sm font-sans">
                    <span className="text-gray-300">Subtotal</span>
                    <span className="font-mono">RM {totalBaseMonthly.toFixed(2)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm font-sans text-green-400">
                      <span>Double Subject Bundle (-10%)</span>
                      <span className="font-mono">- RM {discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Grand Total */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex justify-between items-baseline mb-6">
                <span className="font-sans text-sm font-semibold text-gray-300">Monthly Commitment:</span>
                <div className="text-right">
                  <div className="flex items-baseline justify-end gap-1.5">
                    <span className="font-sans text-sm font-bold text-white">RM</span>
                    <span className="font-display text-4xl font-black text-gold">{finalMonthlyFee.toFixed(2)}</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400 block mt-1">Inclusive of study modules & quiz diagnostic</span>
                </div>
              </div>

              {/* Guarantee bullets */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <ShieldCheck className="h-4 w-4 text-gold flex-shrink-0" />
                  <span>No Registration Fee / Deposit required</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <Clock className="h-4 w-4 text-gold flex-shrink-0" />
                  <span>Cancel or pause anytime with 1-week notice</span>
                </div>
              </div>

              <button
                onClick={() => onEnrollClick(formLevel === 'lower' ? 'Lower Secondary' : 'Upper Secondary', selectedSubjects)}
                className="w-full bg-gold hover:bg-gold-hover text-primary-deep font-sans font-extrabold py-4 px-4 rounded-xl shadow-md transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                id="receipt-enroll-btn"
              >
                <Phone className="h-5 w-5 fill-current" />
                Proceed to Book Slots
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
