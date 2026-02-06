import { useState } from 'react';
import StartScreen from './features/quiz/components/StartScreen';
import QuestionView from './features/quiz/components/QuestionView';
import ResultsScreen from './features/quiz/components/ResultsScreen';
import { useQuizSession } from './features/quiz/hooks/useQuizSession';

type QuizState = 'start' | 'playing' | 'results';

function App() {
  const [quizState, setQuizState] = useState<QuizState>('start');
  const quizSession = useQuizSession();

  const handleStartQuiz = async () => {
    await quizSession.startNewQuiz();
    setQuizState('playing');
  };

  const handleQuizComplete = () => {
    setQuizState('results');
  };

  const handlePlayAgain = async () => {
    await quizSession.startNewQuiz();
    setQuizState('playing');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/generated/quiz-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10">
        {quizState === 'start' && (
          <StartScreen onStart={handleStartQuiz} isLoading={quizSession.isStarting} />
        )}
        
        {quizState === 'playing' && (
          <QuestionView 
            session={quizSession}
            onComplete={handleQuizComplete}
          />
        )}
        
        {quizState === 'results' && (
          <ResultsScreen 
            score={quizSession.score}
            correctAnswers={quizSession.correctAnswers}
            totalQuestions={quizSession.totalQuestions}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 py-4 text-center text-sm text-muted-foreground bg-background/80 backdrop-blur-sm border-t z-20">
        <p>
          © 2026. Built with <span className="text-destructive">♥</span> using{' '}
          <a 
            href="https://caffeine.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
