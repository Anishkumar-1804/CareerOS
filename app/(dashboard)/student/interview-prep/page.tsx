"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, MessageSquare, CheckCircle2, XCircle, Lightbulb, ChevronRight, RotateCcw } from "lucide-react";

const mockQuestions = [
  {
    id: 1,
    category: "Technical",
    question: "Explain the difference between `useEffect` and `useLayoutEffect` in React.",
    idealAnswer: "useEffect runs asynchronously after the render is painted to the screen, making it suitable for most side effects. useLayoutEffect runs synchronously immediately after DOM mutations but before the browser paints, making it ideal for measuring DOM elements or preventing visual flicker.",
    userAnswer: "",
    isCorrect: null,
    feedback: "",
  },
  {
    id: 2,
    category: "System Design",
    question: "How would you design a URL shortening service like bit.ly?",
    idealAnswer: "Key components: 1) A hash function (e.g., Base62) to generate short codes. 2) A distributed database (e.g., Cassandra) to store mappings. 3) A caching layer (e.g., Redis) for frequent redirects. 4) Load balancers to distribute traffic. Considerations include collision handling, analytics tracking, and expiration policies.",
    userAnswer: "",
    isCorrect: null,
    feedback: "",
  },
  {
    id: 3,
    category: "Behavioral",
    question: "Tell me about a time you faced a significant technical challenge and how you overcame it.",
    idealAnswer: "Use the STAR method (Situation, Task, Action, Result). Describe a specific scenario, your role, the technical steps you took to debug/solve it, and the measurable positive outcome (e.g., 'reduced latency by 30%').",
    userAnswer: "",
    isCorrect: null,
    feedback: "",
  }
];

export default function InterviewPrepPage() {
  const [questions, setQuestions] = useState(mockQuestions);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");

  const currentQ = questions[currentQuestionIndex];

  const handleEvaluate = () => {
    // Simulate AI evaluation
    const isGood = userAnswer.length > 50 && userAnswer.toLowerCase().includes("react") || userAnswer.toLowerCase().includes("database");
    setQuestions(prev => prev.map((q, i) => 
      i === currentQuestionIndex ? {
        ...q,
        userAnswer,
        isCorrect: isGood,
        feedback: isGood 
          ? "Great answer! You covered the key technical concepts clearly. Consider adding a specific real-world example to make it even stronger."
          : "Your answer is a bit brief. Try to structure it using the STAR method (for behavioral) or mention specific technologies and trade-offs (for technical)."
      } : q
    ));
    setShowAnswer(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowAnswer(false);
      setUserAnswer("");
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
    setUserAnswer("");
    setQuestions(mockQuestions);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-brand-400" />
          Interview Preparation Assistant
        </h1>
        <p className="text-zinc-400 mt-1">Practice with AI-curated questions and get instant feedback on your responses.</p>
      </div>

      {/* Progress Bar */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-zinc-300">Question {currentQuestionIndex + 1} of {questions.length}</span>
          <span className="text-xs text-zinc-500 uppercase tracking-wider">{currentQ.category}</span>
        </div>
        <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-brand-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-card p-8">
        <h2 className="text-xl font-semibold text-white mb-6 leading-relaxed">{currentQ.question}</h2>
        
        {!showAnswer ? (
          <div className="space-y-4">
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your answer here as if you were speaking in an interview..."
              className="w-full h-40 bg-zinc-950/50 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500/50 resize-none"
            />
            <div className="flex justify-end">
              <button
                onClick={handleEvaluate}
                disabled={userAnswer.trim().length < 10}
                className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Evaluate My Answer
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className={`p-4 rounded-xl border ${currentQ.isCorrect ? "bg-emerald-500/5 border-emerald-500/20" : "bg-amber-500/5 border-amber-500/20"}`}>
              <div className="flex items-start gap-3">
                {currentQ.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className={`text-sm font-semibold mb-1 ${currentQ.isCorrect ? "text-emerald-400" : "text-amber-400"}`}>
                    {currentQ.isCorrect ? "Strong Response" : "Needs Improvement"}
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{currentQ.feedback}</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800">
              <h4 className="text-sm font-semibold text-zinc-300 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-brand-400" /> Ideal Answer Structure
              </h4>
              <p className="text-sm text-zinc-400 leading-relaxed italic">"{currentQ.idealAnswer}"</p>
            </div>

            <div className="flex justify-between pt-4 border-t border-zinc-800">
              <button
                onClick={() => {
                  setShowAnswer(false);
                  setUserAnswer("");
                  setQuestions(prev => prev.map((q, i) => i === currentQuestionIndex ? { ...q, isCorrect: null, feedback: "", userAnswer: "" } : q));
                }}
                className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Try Again
              </button>
              
              {currentQuestionIndex < questions.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-white text-zinc-950 text-sm font-semibold rounded-lg hover:bg-zinc-200 transition-colors flex items-center gap-2"
                >
                  Next Question
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restart Practice
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Tips Section */}
      <div className="glass-card p-6 border border-brand-500/20 bg-brand-500/5">
        <h3 className="text-lg font-semibold text-white mb-4">Pro Interview Tips</h3>
        <ul className="space-y-3">
          {[
            "Use the STAR method (Situation, Task, Action, Result) for behavioral questions.",
            "Think out loud during technical problem-solving; interviewers care about your process.",
            "Prepare 2-3 specific questions to ask the interviewer about the role or company culture.",
            "Research the company's recent news, products, and tech stack before the interview."
          ].map((tip, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}