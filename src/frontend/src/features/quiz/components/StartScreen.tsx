import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Brain, Trophy } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
  isLoading: boolean;
}

export default function StartScreen({ onStart, isLoading }: StartScreenProps) {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-12 min-h-screen flex items-center justify-center">
      <Card className="w-full shadow-2xl border-2">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="flex justify-center">
            <img 
              src="/assets/generated/quiz-logo.dim_512x512.png" 
              alt="Social Studies Quiz"
              className="w-32 h-32 object-contain"
            />
          </div>
          <div>
            <CardTitle className="text-4xl md:text-5xl font-bold mb-3">
              Social Studies Quiz
            </CardTitle>
            <CardDescription className="text-lg">
              Test your knowledge of history, geography, and civics
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center space-y-3 p-4 rounded-lg bg-muted/50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Multiple Questions</h3>
                <p className="text-sm text-muted-foreground">
                  Answer a variety of social studies questions
                </p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3 p-4 rounded-lg bg-muted/50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Track Progress</h3>
                <p className="text-sm text-muted-foreground">
                  See your score and accuracy in real-time
                </p>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3 p-4 rounded-lg bg-muted/50">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Challenge Yourself</h3>
                <p className="text-sm text-muted-foreground">
                  Improve your knowledge with each attempt
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <Button 
              size="lg" 
              onClick={onStart}
              disabled={isLoading}
              className="text-lg px-12 py-6 h-auto font-semibold"
            >
              {isLoading ? 'Loading...' : 'Start Quiz'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
