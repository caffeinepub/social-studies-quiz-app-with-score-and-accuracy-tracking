import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Target, CheckCircle, RotateCcw } from 'lucide-react';
import { calculateAccuracy } from '../state/score';

interface ResultsScreenProps {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

export default function ResultsScreen({ 
  score, 
  correctAnswers, 
  totalQuestions, 
  onPlayAgain 
}: ResultsScreenProps) {
  const accuracy = calculateAccuracy(correctAnswers, totalQuestions);
  
  const getPerformanceMessage = () => {
    if (accuracy >= 90) return { message: 'Outstanding! 🌟', color: 'text-green-600 dark:text-green-400' };
    if (accuracy >= 70) return { message: 'Great job! 🎉', color: 'text-blue-600 dark:text-blue-400' };
    if (accuracy >= 50) return { message: 'Good effort! 💪', color: 'text-yellow-600 dark:text-yellow-400' };
    return { message: 'Keep practicing! 📚', color: 'text-orange-600 dark:text-orange-400' };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="container max-w-3xl mx-auto px-4 py-12 min-h-screen flex items-center justify-center pb-24">
      <Card className="w-full shadow-2xl border-2">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy className="w-12 h-12 text-primary" />
            </div>
          </div>
          <div>
            <CardTitle className="text-4xl md:text-5xl font-bold mb-2">
              Quiz Complete!
            </CardTitle>
            <CardDescription className={`text-2xl font-semibold ${performance.color}`}>
              {performance.message}
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-xl bg-muted/50 border-2">
              <Trophy className="w-10 h-10 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Score</p>
                <p className="text-4xl font-bold">{score}</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-xl bg-muted/50 border-2">
              <CheckCircle className="w-10 h-10 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Correct Answers</p>
                <p className="text-4xl font-bold">{correctAnswers}/{totalQuestions}</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-xl bg-muted/50 border-2">
              <Target className="w-10 h-10 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground mb-1">Accuracy</p>
                <p className="text-4xl font-bold">{accuracy}%</p>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-6 border">
            <h3 className="font-semibold text-lg mb-2">Performance Breakdown</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Questions Answered:</span>
                <span className="font-semibold">{totalQuestions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Correct Responses:</span>
                <span className="font-semibold text-green-600 dark:text-green-400">{correctAnswers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Incorrect Responses:</span>
                <span className="font-semibold text-destructive">{totalQuestions - correctAnswers}</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="text-muted-foreground">Points per Correct:</span>
                <span className="font-semibold">10 points</span>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <Button 
              size="lg" 
              onClick={onPlayAgain}
              className="text-lg px-12 py-6 h-auto font-semibold"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Play Again
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
