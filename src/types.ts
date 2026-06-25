export type FormLevel = 'Form 1' | 'Form 2' | 'Form 3' | 'Form 4' | 'Form 5';

export interface Subject {
  id: string;
  name: string;
  level: 'lower' | 'upper'; // lower: Form 1-3, upper: Form 4-5
  description: string;
}

export interface TimetableSlot {
  id: string;
  level: string;
  subject: string;
  day: string;
  time: string;
  mode: 'Physical' | 'Online' | 'Hybrid';
}

export interface EnrollmentForm {
  name: string;
  parentName: string;
  phone: string;
  email: string;
  level: FormLevel;
  subjects: string[];
  preferredMode: 'Physical' | 'Online';
  message: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Student' | 'Parent';
  gradeBefore: string;
  gradeAfter: string;
  text: string;
  level: string;
  school?: string;
}

export interface QuizQuestion {
  id: number;
  level: 'lower' | 'upper';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
