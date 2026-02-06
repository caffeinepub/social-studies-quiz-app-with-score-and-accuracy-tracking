import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle2, XCircle } from 'lucide-react';
import ProgressHeader from './ProgressHeader';
import type { useQuizSession } from '../hooks/useQuizSession';

interface QuestionViewProps {
  session: ReturnType<typeof useQuizSession>;
  onComplete: () => void;
}

export default function QuestionView({ session, onComplete }: QuestionViewProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const { currentQuestion, currentQuestionIndex, totalQuestions, isLastQuestion, submitAnswer, nextQuestion, isSubmitting } = session;

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer('');
    setFeedback(null);
    setHasSubmitted(false);
  }, [currentQuestionIndex]);

  if (!currentQuestion) {
    return (
      <div className="container max-w-3xl mx-auto px-4 py-12">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Loading questions...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!selectedAnswer || hasSubmitted) return;

    const selectedIndex = BigInt(selectedAnswer);
    const result = await submitAnswer(currentQuestion.id, selectedIndex);

    if (result) {
      setHasSubmitted(true);
      setFeedback({
        correct: result.correct,
        message: result.correct 
          ? '🎉 Correct! Well done!' 
          : '❌ Incorrect. Keep learning!',
      });
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete();
    } else {
      nextQuestion();
    }
  };

  return (
    <div className="container max-w-3xl mx-auto px-4 py-8 pb-24">
      <ProgressHeader 
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={totalQuestions}
        correctAnswers={session.correctAnswers}
        score={session.score}
      />

      <Card className="mt-6 shadow-xl border-2">
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl leading-relaxed">
            {currentQuestion.text}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <RadioGroup 
            value={selectedAnswer} 
            onValueChange={setSelectedAnswer}
            disabled={hasSubmitted}
            className="space-y-3"
          >
            {currentQuestion.options.map((option, index) => (
              <div 
                key={index}
                className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                  selectedAnswer === String(index)
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                } ${hasSubmitted ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'}`}
              >
                <RadioGroupItem value={String(index)} id={`option-${index}`} />
                <Label 
                  htmlFor={`option-${index}`}
                  className="flex-1 cursor-pointer text-base md:text-lg font-medium"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>

          {feedback && (
            <Alert className={feedback.correct ? 'border-green-500 bg-green-50 dark:bg-green-950/20' : 'border-destructive bg-destructive/5'}>
              <div className="flex items-center gap-2">
                {feedback.correct ? (
                  <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className="h-5 w-5 text-destructive" />
                )}
                <AlertDescription className="text-base font-medium">
                  {feedback.message}
                </AlertDescription>
              </div>
            </Alert>
          )}

          <div className="flex gap-3 pt-4">
            {!hasSubmitted ? (
              <Button 
                onClick={handleSubmit}
                disabled={!selectedAnswer || isSubmitting}
                size="lg"
                className="flex-1 text-lg font-semibold"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Answer'}
              </Button>
            ) : (
              <Button 
                onClick={handleNext}
                size="lg"
                className="flex-1 text-lg font-semibold"
              >
                {isLastQuestion ? 'View Results' : 'Next Question'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
