import { Flame, Compass, BadgePercent, GraduationCap, MessagesSquare, Smile } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUsSection() {
  const points = [
    {
      icon: <Compass className="h-6 w-6 text-primary" />,
      title: 'Easy-to-Understand Lessons',
      description: 'We don’t skip steps. Mathematical formulas are taught sequentially with visual analogies, proving that anyone can solve equations when given the right blueprint.'
    },
    {
      icon: <Smile className="h-6 w-6 text-gold" />,
      title: 'Small Group Learning (Max 15)',
      description: 'Forget crowded lecture halls. Our limited seating ensures Cikgu has time to personally look over your child’s workings and explain individual mistakes.'
    },
    {
      icon: <GraduationCap className="h-6 w-6 text-primary" />,
      title: 'Exam-Focused Teaching',
      description: 'Direct mapping of the latest KSSM paper patterns, marking schemes, and standard mistakes. Students practice with real past-year SPM/UASA style questions.'
    },
    {
      icon: <BadgePercent className="h-6 w-6 text-gold" />,
      title: 'Affordable Rates (RM25/Hour)',
      description: 'Premium mathematics coaching doesn’t have to break the bank. Our hourly rate of RM25 ensures families in Malaysia can support their children affordably.'
    },
    {
      icon: <MessagesSquare className="h-6 w-6 text-primary" />,
      title: 'Strong Student Support',
      description: 'Stuck on a school homework question? Our students enjoy direct access to Cikgu via WhatsApp outside of class hours for quick step-by-step help.'
    },
    {
      icon: <Flame className="h-6 w-6 text-gold" />,
      title: 'Confidence Boost Modules',
      description: 'By celebrating small wins and progress, we help students overcome math anxiety and replace fear with logical, scientific confidence.'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="why-us-header">
          <span className="font-sans text-xs font-bold text-gold uppercase tracking-widest">
            THE ONLY MATHS ADVANTAGE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight mt-3">
            Why Hundreds of Parents Trust Us
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-600 mt-5 text-base sm:text-lg">
            We focus strictly on Mathematics. This narrow specialization allows us to channel 100% of our energy, resources, and custom practice sheets into high-quality maths instruction.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="why-us-grid">
          {points.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 sm:p-8 rounded-2xl border border-gray-150 bg-white hover:bg-primary-light/10 hover:border-primary/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              id={`why-us-card-${idx}`}
            >
              <div>
                <div className="bg-primary-light border border-primary/10 rounded-xl p-3 w-12 h-12 flex items-center justify-center mb-6">
                  {point.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-primary-deep mb-3">
                  {point.title}
                </h3>
                <p className="font-sans text-sm text-gray-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
