import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertCircle, RefreshCw, Trophy, ArrowRight, HelpCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface MathQuizSectionProps {
  onContactClick: () => void;
}

export default function MathQuizSection({ onContactClick }: MathQuizSectionProps) {
  const [quizLevel, setQuizLevel] = useState<'lower' | 'upper'>('lower');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  // Filter questions for active level
  const questions = QUIZ_QUESTIONS.filter((q) => q.level === quizLevel);
  const currentQuestion = questions[currentQuestionIndex];

  const handleLevelChange = (level: 'lower' | 'upper') => {
    setQuizLevel(level);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setHasSubmitted(false);
    setScore(0);
    setQuizComplete(false);
  };

  const handleOptionSelect = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedOptionIndex(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null || hasSubmitted) return;
    setHasSubmitted(true);
    if (selectedOptionIndex === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOptionIndex(null);
    setHasSubmitted(false);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizComplete(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setHasSubmitted(false);
    setScore(0);
    setQuizComplete(false);
  };

  return (
    <section id="quiz" className="py-20 bg-white border-t border-gray-150">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-12" id="quiz-header">
          <span className="font-sans text-xs font-bold text-primary bg-primary-light border border-primary/20 px-3 py-1 rounded-full uppercase tracking-widest inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-gold" />
            DIAGNOSTIC TEST CHALLENGE
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-deep tracking-tight mt-4">
            Try Our 2-Minute Maths Challenge!
          </h2>
          <p className="font-sans text-sm text-gray-500 mt-2 max-w-xl mx-auto">
            See how we break down tough mathematical concepts. Select your level to try a quick algebra or calculus quiz.
          </p>
        </div>

        {/* Level Toggle Tabs */}
        <div className="flex justify-center gap-2 mb-8" id="quiz-level-selector">
          <button
            onClick={() => handleLevelChange('lower')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-sans transition-all duration-150 cursor-pointer ${
              quizLevel === 'lower'
                ? 'bg-primary-deep text-white shadow-sm'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            Form 1 - 3 (Lower Secondary)
          </button>
          <button
            onClick={() => handleLevelChange('upper')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-sans transition-all duration-150 cursor-pointer ${
              quizLevel === 'upper'
                ? 'bg-primary-deep text-white shadow-sm'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            Form 4 - 5 (Upper Secondary)
          </button>
        </div>

        {/* Quiz Body Card */}
        <div className="bg-gray-50 border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm" id="quiz-container-card">
          <AnimatePresence mode="wait">
            {!quizComplete ? (
              <motion.div
                key={`${quizLevel}-${currentQuestionIndex}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                id="active-quiz-view"
              >
                {/* Progress bar */}
                <div className="flex justify-between items-center text-xs font-mono text-gray-500 mb-6">
                  <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                  <span>Score: {score} / {questions.length}</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-full mb-6 overflow-hidden">
                  <div
                    className="bg-primary h-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <h3 className="font-display text-lg sm:text-xl font-bold text-primary-deep mb-6 flex gap-2 items-start">
                  <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{currentQuestion.question}</span>
                </h3>

                {/* Multiple Choice Options */}
                <div className="space-y-3 mb-6" id="quiz-options-list">
                  {currentQuestion.options.map((option, idx) => {
                    let optionStyle = 'border-gray-200 bg-white text-gray-700 hover:border-gray-300';
                    
                    if (selectedOptionIndex === idx) {
                      optionStyle = 'border-primary bg-primary-light/40 text-primary-deep font-semibold';
                    }

                    if (hasSubmitted) {
                      if (idx === currentQuestion.correctIndex) {
                        optionStyle = 'border-green-500 bg-green-50 text-green-800 font-semibold';
                      } else if (selectedOptionIndex === idx) {
                        optionStyle = 'border-red-500 bg-red-50 text-red-800';
                      } else {
                        optionStyle = 'border-gray-100 bg-white/50 text-gray-400 pointer-events-none';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={hasSubmitted}
                        onClick={() => handleOptionSelect(idx)}
                        className={`w-full p-4 rounded-xl border text-left font-sans text-sm transition-all duration-200 flex items-center justify-between cursor-pointer ${optionStyle}`}
                      >
                        <span>{option}</span>
                        {hasSubmitted && idx === currentQuestion.correctIndex && (
                          <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                        )}
                        {hasSubmitted && selectedOptionIndex === idx && idx !== currentQuestion.correctIndex && (
                          <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                  {!hasSubmitted ? (
                    <button
                      disabled={selectedOptionIndex === null}
                      onClick={handleSubmitAnswer}
                      className={`font-sans font-bold text-sm px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                        selectedOptionIndex === null
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-primary hover:bg-primary-dark text-white shadow-sm'
                      }`}
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="bg-primary-deep hover:bg-primary-dark text-white font-sans font-bold text-sm px-6 py-3 rounded-xl shadow-sm flex items-center gap-1.5 transition-colors duration-200 cursor-pointer"
                    >
                      {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Explanation text showing math step-by-step beauty */}
                <AnimatePresence>
                  {hasSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-6 p-4 rounded-xl bg-gold-light/40 border border-gold/20 text-xs sm:text-sm text-gray-700 leading-relaxed font-sans"
                    >
                      <span className="font-bold text-gold-dark block mb-1">Step-by-Step Explanation:</span>
                      {currentQuestion.explanation}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
                id="quiz-results-view"
              >
                <div className="inline-flex items-center justify-center p-4 bg-gold-light text-gold rounded-full mb-6">
                  <Trophy className="h-10 w-10 text-gold-dark" />
                </div>

                <h3 className="font-display text-2xl font-extrabold text-primary-deep mb-2">
                  Test Completed!
                </h3>
                <p className="font-sans text-sm text-gray-600 mb-6">
                  You scored <span className="font-bold text-primary text-lg">{score}</span> out of <span className="font-bold text-primary-deep text-lg">{questions.length}</span>.
                </p>

                <div className="bg-white border border-gray-150 rounded-xl p-5 max-w-md mx-auto mb-8 text-left font-sans text-sm text-gray-600 leading-relaxed">
                  {score === questions.length ? (
                    <p className="text-center font-semibold text-green-700">
                      Excellent! You have a strong grasp of fundamentals. Let's maintain this momentum for your school exams!
                    </p>
                  ) : (
                    <p className="text-center font-medium">
                      Math is easily mastered once you break down the steps. Our personalized coaching will fill in any learning gaps.
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={handleResetQuiz}
                    className="font-sans font-semibold text-sm border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 px-5 py-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Try Again
                  </button>

                  <button
                    onClick={onContactClick}
                    className="font-sans font-bold text-sm bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                  >
                    Book Free Trial Session
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
