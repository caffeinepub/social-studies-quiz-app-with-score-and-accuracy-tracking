import { useState, useCallback } from 'react';
import { useActor } from '@/hooks/useActor';
import type { PublicQuestion, QuizResult } from '@/backend';

export function useQuizSession() {
  const { actor } = useActor();
  const [sessionId, setSessionId] = useState<bigint | null>(null);
  const [questions, setQuestions] = useState<PublicQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<bigint>>(new Set());
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [score, setScore] = useState(0);
  const [isStarting, setIsStarting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const startNewQuiz = useCallback(async () => {
    if (!actor) return;
    
    setIsStarting(true);
    try {
      // Start a new session
      const newSessionId = await actor.startQuiz();
      
      // Fetch questions
      const questionBank = await actor.getPublicQuestionBank();
      
      setSessionId(newSessionId);
      setQuestions(questionBank);
      setCurrentQuestionIndex(0);
      setAnsweredQuestions(new Set());
      setCorrectAnswers(0);
      setScore(0);
    } catch (error) {
      console.error('Failed to start quiz:', error);
    } finally {
      setIsStarting(false);
    }
  }, [actor]);

  const submitAnswer = useCallback(async (questionId: bigint, selectedIndex: bigint): Promise<QuizResult | null> => {
    if (!actor || sessionId === null || answeredQuestions.has(questionId)) {
      return null;
    }

    setIsSubmitting(true);
    try {
      const result = await actor.submitAnswer(sessionId, questionId, selectedIndex);
      
      // Update local state with backend response
      setAnsweredQuestions(prev => new Set(prev).add(questionId));
      setCorrectAnswers(Number(result.correctAnswers));
      setScore(Number(result.score));
      
      return result;
    } catch (error) {
      console.error('Failed to submit answer:', error);
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, [actor, sessionId, answeredQuestions]);

  const nextQuestion = useCallback(() => {
    setCurrentQuestionIndex(prev => prev + 1);
  }, []);

  const currentQuestion = questions[currentQuestionIndex] || null;
  const totalQuestions = questions.length;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  const hasAnsweredCurrent = currentQuestion ? answeredQuestions.has(currentQuestion.id) : false;

  return {
    sessionId,
    questions,
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    correctAnswers,
    score,
    isStarting,
    isSubmitting,
    isLastQuestion,
    hasAnsweredCurrent,
    startNewQuiz,
    submitAnswer,
    nextQuestion,
  };
}
