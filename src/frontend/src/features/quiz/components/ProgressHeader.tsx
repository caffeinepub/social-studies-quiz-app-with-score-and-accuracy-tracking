import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, Target } from 'lucide-react';

interface ProgressHeaderProps {
  currentQuestion: number;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
}

export default function ProgressHeader({ 
  currentQuestion, 
  totalQuestions, 
  correctAnswers,
  score 
}: ProgressHeaderProps) {
  const progress = (currentQuestion / totalQuestions) * 100;
  const accuracy = currentQuestion > 0 ? Math.round((correctAnswers / currentQuestion) * 100) : 0;

  return (
    <Card className="border-2">
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Progress:</span>
              <span className="text-lg font-bold">
                Question {currentQuestion} of {totalQuestions}
              </span>
            </div>
          </div>
          
          <Progress value={progress} className="h-2" />

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
              <Trophy className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Score</p>
                <p className="text-xl font-bold">{score}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
              <Target className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Accuracy</p>
                <p className="text-xl font-bold">{accuracy}%</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
