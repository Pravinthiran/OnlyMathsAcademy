import { Subject, TimetableSlot, Testimonial, QuizQuestion } from './types';

export const SUBJECTS: Subject[] = [
  {
    id: 'f13-maths',
    name: 'KSSM Mathematics (Form 1 - 3)',
    level: 'lower',
    description: 'Master fundamentals like algebraic expressions, ratios, linear equations, and basic geometry. Prepares for UASA exams.'
  },
  {
    id: 'f45-maths',
    name: 'KSSM Mathematics (Form 4 - 5)',
    level: 'upper',
    description: 'Core syllabus covering quadratic functions, matrices, probability, and mathematical reasoning. Direct SPM examination focus.'
  },
  {
    id: 'f45-addmaths',
    name: 'KSSM Additional Mathematics (Form 4 - 5)',
    level: 'upper',
    description: 'Advanced mastery of functions, quadratic equations, differentiation, integration, and vectors. Designed for pure science students.'
  }
];

export const TIMETABLE: TimetableSlot[] = [
  {
    id: 't1',
    level: 'Form 1 & 2',
    subject: 'Mathematics (KSSM)',
    day: 'Friday',
    time: '8:00 PM - 10:00 PM',
    mode: 'Online'
  },
  {
    id: 't2',
    level: 'Form 3',
    subject: 'Mathematics (KSSM)',
    day: 'Saturday',
    time: '10:00 AM - 12:00 PM',
    mode: 'Hybrid'
  },
  {
    id: 't3',
    level: 'Form 4',
    subject: 'Mathematics (KSSM)',
    day: 'Saturday',
    time: '2:00 PM - 4:00 PM',
    mode: 'Hybrid'
  },
  {
    id: 't4',
    level: 'Form 4',
    subject: 'Additional Mathematics',
    day: 'Sunday',
    time: '10:00 AM - 12:00 PM',
    mode: 'Hybrid'
  },
  {
    id: 't5',
    level: 'Form 5',
    subject: 'Mathematics (KSSM) [SPM Focus]',
    day: 'Saturday',
    time: '4:30 PM - 6:30 PM',
    mode: 'Hybrid'
  },
  {
    id: 't6',
    level: 'Form 5',
    subject: 'Additional Mathematics [SPM Focus]',
    day: 'Sunday',
    time: '2:00 PM - 4:00 PM',
    mode: 'Hybrid'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Ahmad Faiz',
    role: 'Student',
    gradeBefore: 'Grade D (Form 4)',
    gradeAfter: 'Grade A+ (SPM)',
    text: 'Cikgu explained complex Additional Mathematics concepts using very simple logic. The step-by-step methods and exam-oriented tips completely changed my attitude towards maths!',
    level: 'Form 5 Student',
    school: 'SMK Damansara Utama'
  },
  {
    id: 'test-2',
    name: 'Mrs. Evelyn Wong',
    role: 'Parent',
    gradeBefore: 'Grade E (Form 3)',
    gradeAfter: 'Grade A (UASA)',
    text: 'My daughter used to cry doing algebra. Since she started at Only Maths Academy, her grades jumped from E to A. At RM25/hour, this is the most effective and affordable investment we made for her studies.',
    level: 'Parent of Form 3 Student',
    school: 'Kuala Lumpur'
  },
  {
    id: 'test-3',
    name: 'Logeswaran',
    role: 'Student',
    gradeBefore: 'Grade C',
    gradeAfter: 'Grade A',
    text: 'The small group size means the teacher pays attention to my personal mistakes. The custom practice sheets helped me master tricky SPM subjects like Matrices and Probability.',
    level: 'Form 5 Student',
    school: 'SMK Bukit Bintang'
  },
  {
    id: 'test-4',
    name: 'Madam Noraini',
    role: 'Parent',
    gradeBefore: 'Grade D (Form 1)',
    gradeAfter: 'Grade B+ (Form 2)',
    text: 'Very flexible hybrid options, friendly atmosphere, and extremely systematic teaching module. My son now actively answers math questions in school. Strongly recommended!',
    level: 'Parent of Form 2 Student',
    school: 'Subang Jaya'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    level: 'lower',
    question: 'Solve for x:  3(x - 4) = 15',
    options: ['x = 5', 'x = 9', 'x = 7', 'x = 1'],
    correctIndex: 1,
    explanation: 'Divide both sides by 3 to get (x - 4) = 5. Then, add 4 to both sides: x = 5 + 4 = 9.'
  },
  {
    id: 2,
    level: 'lower',
    question: 'If the ratio of boys to girls in a class is 2 : 3, and there are 12 boys, how many girls are there?',
    options: ['18 girls', '15 girls', '8 girls', '20 girls'],
    correctIndex: 0,
    explanation: 'Ratio is 2 parts for boys and 3 parts for girls. Since 2 parts = 12, then 1 part = 6. Girls = 3 parts = 3 × 6 = 18 girls.'
  },
  {
    id: 3,
    level: 'upper',
    question: 'Find the roots of the quadratic equation: x² - 5x + 6 = 0',
    options: ['x = -2, -3', 'x = 1, 5', 'x = 2, 3', 'x = 2, -3'],
    correctIndex: 2,
    explanation: 'Factorizing the quadratic expression gives (x - 2)(x - 3) = 0. Therefore, x = 2 or x = 3.'
  },
  {
    id: 4,
    level: 'upper',
    question: 'If y = 3x² - 4x + 1, find the derivative dy/dx.',
    options: ['dy/dx = 6x', 'dy/dx = 6x - 4', 'dy/dx = 3x - 4', 'dy/dx = 6x² - 4'],
    correctIndex: 1,
    explanation: 'Using the power rule: d/dx(3x²) = 6x, and d/dx(-4x) = -4, and d/dx(1) = 0. So dy/dx = 6x - 4.'
  }
];
