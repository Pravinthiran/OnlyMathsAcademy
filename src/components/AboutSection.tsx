import { Target, Users, Award, Percent } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutSection() {
  const pillars = [
    {
      icon: <Target className="h-6 w-6 text-primary" />,
      title: 'Targeted Concept Mastery',
      description: 'We don’t believe in rote memorization. Our teaching breaks down complex arithmetic, geometry, and calculus formulas into step-by-step visual models.'
    },
    {
      icon: <Users className="h-6 w-6 text-gold" />,
      title: 'Small-Group Focused Support',
      description: 'With small classes (max 15 students), we closely monitor every student’s draft workings, instantly correcting algebraic mistakes before they become bad habits.'
    },
    {
      icon: <Award className="h-6 w-6 text-primary" />,
      title: 'Exam-Oriented Strategies',
      description: 'We prepare students with actual KSSM exam-style questions, past SPM trends, and time management strategies to tackle high-order thinking questions (KBAT).'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="about-header">
          <h2 className="font-sans text-xs font-bold text-gold uppercase tracking-widest mb-3">WHO WE ARE</h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-primary-deep tracking-tight">
            Empowering Malaysian Students to Overcome the Fear of Maths
          </h3>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-600 mt-5 text-base sm:text-lg">
            At Only Maths Academy, we believe that every student has the capacity to excel in Mathematics. It is not about talent; it is about proper guidance, clear explanation, and consistent practice.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Mission statement and numbers */}
          <div className="lg:col-span-5 space-y-6" id="about-stats-panel">
            <div className="bg-primary-light border border-primary/10 rounded-2xl p-8 shadow-sm">
              <span className="font-mono text-xs font-extrabold text-primary uppercase tracking-widest block mb-2">Our Mission</span>
              <p className="font-sans text-primary-deep text-lg font-medium leading-relaxed">
                "To make high-quality mathematics coaching accessible and affordable to every Malaysian family, helping secondary students gain lifetime confidence through structured analytical thinking."
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-gray-150 rounded-xl p-5 text-center bg-white shadow-xs">
                <div className="font-display text-3xl font-black text-primary mb-1">92%</div>
                <div className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider">A & B Grades</div>
              </div>
              <div className="border border-gray-150 rounded-xl p-5 text-center bg-white shadow-xs">
                <div className="font-display text-3xl font-black text-gold mb-1">RM25</div>
                <div className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-wider">Hourly Rate</div>
              </div>
            </div>
          </div>

          {/* Right Column: Three core pillars */}
          <div className="lg:col-span-7 space-y-6" id="about-pillars">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col sm:flex-row gap-5 p-6 rounded-2xl border border-gray-100 hover:border-primary/20 hover:bg-primary-light/30 transition-all duration-300 bg-white shadow-xs"
              >
                <div className="bg-gray-50 p-3 rounded-xl h-12 w-12 flex items-center justify-center flex-shrink-0 self-start">
                  {pillar.icon}
                </div>
                <div>
                  <h4 className="font-sans text-lg font-bold text-primary-deep mb-2">{pillar.title}</h4>
                  <p className="font-sans text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
