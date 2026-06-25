import React, { useState, useEffect } from 'react';
import { Send, Phone, MessageCircle, CheckCircle2, Clock, MapPin, Mail, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EnrollmentForm, FormLevel } from '../types';

interface ContactSectionProps {
  prefilledLevel?: string;
  prefilledSubjects?: string[];
}

export default function ContactSection({ prefilledLevel = 'Form 4', prefilledSubjects = [] }: ContactSectionProps) {
  const [form, setForm] = useState<EnrollmentForm>({
    name: '',
    parentName: '',
    phone: '',
    email: '',
    level: 'Form 4',
    subjects: ['Mathematics'],
    preferredMode: 'Online',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [generatedWaLink, setGeneratedWaLink] = useState('');

  // Sync prefilled values from other parts of the page (e.g. Hero, pricing estimator click)
  useEffect(() => {
    if (prefilledLevel) {
      setForm((prev) => ({ ...prev, level: prefilledLevel as FormLevel }));
    }
  }, [prefilledLevel]);

  useEffect(() => {
    if (prefilledSubjects && prefilledSubjects.length > 0) {
      setForm((prev) => ({ ...prev, subjects: prefilledSubjects }));
    }
  }, [prefilledSubjects]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleModeChange = (mode: 'Online' | 'Physical') => {
    setForm((prev) => ({ ...prev, preferredMode: mode }));
  };

  const handleSubjectChange = (subject: string) => {
    setForm((prev) => {
      const active = prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject];
      // Keep at least one subject
      return { ...prev, subjects: active.length === 0 ? ['Mathematics'] : active };
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Academy WhatsApp Number
    const WHATSAPP_NUMBER = '601140083946';

    // Build the formatted text message
    const textMessage = `Hello Only Maths Academy! I would like to enroll in a class.
Here are my details:
• Student Name: ${form.name}
• Parent Name: ${form.parentName || 'N/A'}
• Phone Number: ${form.phone}
• Form Level: ${form.level}
• Subjects: ${form.subjects.join(', ')}
• Study Mode: ${form.preferredMode}
• Message: ${form.message || 'Ready to start!'}`;

    // Encode URL parameter
    const encodedText = encodeURIComponent(textMessage);
    const waLink = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedText}`;

    setGeneratedWaLink(waLink);
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setForm({
      name: '',
      parentName: '',
      phone: '',
      email: '',
      level: 'Form 4',
      subjects: ['Mathematics'],
      preferredMode: 'Online',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 border-t border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="contact-header">
          <span className="font-sans text-xs font-bold text-primary bg-primary-light text-primary px-3 py-1.5 rounded-full border border-primary/20">
            SECURE YOUR STUDY SLOT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight mt-5">
            Start Your Maths Journey Today
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-600 mt-5 text-base sm:text-lg">
            Complete the quick form below. It takes under 60 seconds, and you can instantly launch your reservation via WhatsApp to lock in the RM25/hr rate.
          </p>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-content">
          
          {/* Left Column: Academy contact coordinates */}
          <div className="lg:col-span-5 space-y-8" id="contact-info-cards">
            
            <div className="bg-primary-deep text-white p-8 rounded-2xl shadow-md space-y-6">
              <h3 className="font-display text-xl font-bold text-white mb-2">Academy Coordinates</h3>
              <p className="text-sm text-gray-300 font-sans leading-relaxed">
                Need help before enrolling? Speak directly with Cikgu. We respond within 1 hour during weekdays.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10 font-sans text-sm">
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white">Call / WhatsApp</h4>
                    <p className="text-gray-300 mt-0.5">+60 11-4008 3946</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white">Email Address</h4>
                    <p className="text-gray-300 mt-0.5">manivelpravin@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white">Learning Center</h4>
                    <p className="text-gray-300 mt-0.5">
                      Online & Klang Valley, Malaysia
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Timing Card */}
            <div className="bg-white border border-gray-150 p-6 rounded-2xl shadow-xs flex gap-4 items-start">
              <Clock className="h-6 w-6 text-gold flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-sans text-sm font-bold text-primary-deep">Trial Sessions</h4>
                <p className="font-sans text-xs text-gray-500 mt-1 leading-relaxed">
                  Every new student is entitled to a <strong>1-hour free assessment trial</strong> to determine their algebraic proficiency. Contact Cikgu to reserve a slot.
                </p>
              </div>
            </div>

            {/* Direct WhatsApp Badge Card */}
            <div className="bg-green-50 border border-green-200/60 p-6 rounded-2xl shadow-xs flex flex-col justify-between">
              <div className="flex gap-4 items-start mb-4">
                <MessageCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans text-sm font-bold text-green-800">Quick WhatsApp Enquiry</h4>
                  <p className="font-sans text-xs text-green-700 mt-1 leading-relaxed">
                    Skip the form and chat directly with us on WhatsApp for any custom questions or syllabus enquiries.
                  </p>
                </div>
              </div>
              <a
                href="https://api.whatsapp.com/send?phone=601140083946&text=Hello%20Only%20Maths%20Academy!%20I%20have%20a%20few%20questions%20regarding%20the%20maths%20tuition."
                target="_blank"
                rel="noreferrer"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-sans font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-colors duration-150"
              >
                Instant Chat on WhatsApp
                <ChevronRight className="h-3 w-3" />
              </a>
            </div>

          </div>

          {/* Right Column: Intake enrollment form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-150 p-6 sm:p-8 shadow-sm" id="enrollment-form-card">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-5"
                >
                  <h3 className="font-display text-xl font-bold text-primary-deep mb-4">Class Booking Request</h3>
                  
                  {/* Student Name */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">
                      Student Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Muhammad Alif"
                      className="w-full p-3 border border-gray-200 rounded-xl font-sans text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                    />
                  </div>

                  {/* Grid Name + Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">
                        Parent Name (Optional)
                      </label>
                      <input
                        type="text"
                        name="parentName"
                        value={form.parentName}
                        onChange={handleChange}
                        placeholder="e.g. Encik Rosli"
                        className="w-full p-3 border border-gray-200 rounded-xl font-sans text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">
                        WhatsApp Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="e.g. 012-3456789"
                        className="w-full p-3 border border-gray-200 rounded-xl font-sans text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Form Level */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">
                        Student Form level *
                      </label>
                      <select
                        name="level"
                        value={form.level}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-200 bg-white rounded-xl font-sans text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      >
                        <option value="Form 1">Form 1 (Lower Secondary)</option>
                        <option value="Form 2">Form 2 (Lower Secondary)</option>
                        <option value="Form 3">Form 3 (Lower Secondary)</option>
                        <option value="Form 4">Form 4 (Upper Secondary)</option>
                        <option value="Form 5">Form 5 (Upper Secondary / SPM)</option>
                      </select>
                    </div>

                    {/* Mode selector */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">
                        Preferred Study Mode *
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleModeChange('Online')}
                          className={`p-3 border rounded-xl text-xs font-bold font-sans transition-all duration-200 ${
                            form.preferredMode === 'Online'
                              ? 'border-primary bg-primary-light text-primary'
                              : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                          }`}
                        >
                          Online Webcast
                        </button>
                        <button
                          type="button"
                          onClick={() => handleModeChange('Physical')}
                          className={`p-3 border rounded-xl text-xs font-bold font-sans transition-all duration-200 ${
                            form.preferredMode === 'Physical'
                              ? 'border-primary bg-primary-light text-primary'
                              : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                          }`}
                        >
                          Physical Center
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Subjects Selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-3 font-sans">
                      Select Subject(s) *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleSubjectChange('Mathematics')}
                        className={`p-3 border rounded-xl text-left font-sans text-xs font-semibold flex items-center justify-between ${
                          form.subjects.includes('Mathematics')
                            ? 'border-primary bg-primary-light/30 text-primary-deep'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <span>Core Mathematics (KSSM)</span>
                        <input
                          type="checkbox"
                          checked={form.subjects.includes('Mathematics')}
                          readOnly
                          className="rounded border-gray-300 text-primary focus:ring-primary pointer-events-none"
                        />
                      </button>

                      <button
                        type="button"
                        disabled={form.level === 'Form 1' || form.level === 'Form 2' || form.level === 'Form 3'}
                        onClick={() => handleSubjectChange('Additional Mathematics')}
                        className={`p-3 border rounded-xl text-left font-sans text-xs font-semibold flex items-center justify-between ${
                          form.level === 'Form 1' || form.level === 'Form 2' || form.level === 'Form 3'
                            ? 'opacity-40 cursor-not-allowed border-gray-100 bg-gray-50'
                            : form.subjects.includes('Additional Mathematics')
                            ? 'border-gold bg-gold-light/30 text-primary-deep'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <span>Add Mathematics (F4-5 only)</span>
                        <input
                          type="checkbox"
                          disabled={form.level === 'Form 1' || form.level === 'Form 2' || form.level === 'Form 3'}
                          checked={form.subjects.includes('Additional Mathematics')}
                          readOnly
                          className="rounded border-gray-300 text-gold focus:ring-gold pointer-events-none"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">
                      Brief Message or Questions (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="e.g. My child struggle with algebra factorization. Interested in physical Saturday morning slot."
                      rows={3}
                      className="w-full p-3 border border-gray-200 rounded-xl font-sans text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-dark text-white font-sans font-bold py-4 px-4 rounded-xl shadow-md transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <Send className="h-4.5 w-4.5 text-gold-hover" />
                    Submit & Open WhatsApp
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-form-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8"
                  id="enrollment-success-view"
                >
                  <div className="inline-flex p-3 bg-green-50 text-green-600 border border-green-200 rounded-full mb-5">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-primary-deep mb-2">
                    Request Generated!
                  </h3>
                  <p className="font-sans text-sm text-gray-600 max-w-md mx-auto mb-6">
                    Thank you, <span className="font-bold text-primary-deep">{form.name}</span>. We have formatted your tuition slot reservation message beautifully. Click below to instantly send it to Cikgu on WhatsApp.
                  </p>

                  {/* Receipt overview */}
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 text-left text-xs font-sans max-w-sm mx-auto mb-6 space-y-1.5 text-gray-600">
                    <div><strong>Form Level:</strong> {form.level}</div>
                    <div><strong>Subject(s):</strong> {form.subjects.join(', ')}</div>
                    <div><strong>Study Mode:</strong> {form.preferredMode}</div>
                    <div><strong>Tuition Fee:</strong> RM25 per hour (no deposit)</div>
                  </div>

                  <div className="flex flex-col gap-3 max-w-sm mx-auto">
                    <a
                      href={generatedWaLink}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-green-600 hover:bg-green-700 text-white font-sans font-extrabold py-3.5 px-4 rounded-xl shadow-md transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Send to Cikgu on WhatsApp
                    </a>

                    <button
                      onClick={handleResetForm}
                      className="font-sans font-semibold text-xs text-gray-500 hover:text-gray-800 underline mt-2 cursor-pointer"
                    >
                      Edit details / Fill again
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
