'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { fetchQuiz } from '@/lib/mocks/learning';
import type { MCQ } from '@/lib/types';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

export default function MCQViewer({ quizId }: { quizId: string }) {
  const [mcqs, setMcqs] = useState<MCQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    fetchQuiz(quizId).then(data => {
      setMcqs(data);
      setLoading(false);
    });
  }, [quizId]);

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === mcqs[currentQuestionIndex].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    setCurrentQuestionIndex(i => i + 1);
  };
  
  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
  }

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  if (mcqs.length === 0) {
    return <p>No questions found for this quiz.</p>;
  }
  
  if (currentQuestionIndex >= mcqs.length) {
    return (
      <Card className="text-center">
        <CardHeader>
          <CardTitle>Quiz Complete!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">Your Score: {score} / {mcqs.length}</p>
          <p className="text-muted-foreground">You answered {Math.round((score/mcqs.length) * 100)}% correctly.</p>
          <Button onClick={handleRestartQuiz} className="mt-6">Retake Quiz</Button>
        </CardContent>
      </Card>
    );
  }

  const currentQuestion = mcqs[currentQuestionIndex];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Question {currentQuestionIndex + 1} of {mcqs.length}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-semibold text-lg mb-6">{currentQuestion.question}</p>
        <RadioGroup
          value={selectedOption !== null ? String(selectedOption) : undefined}
          onValueChange={(value) => setSelectedOption(Number(value))}
          disabled={isAnswered}
        >
          {currentQuestion.options.map((option, index) => {
            const isCorrect = index === currentQuestion.correctAnswer;
            const isSelected = index === selectedOption;
            let stateIndicator = null;
            if (isAnswered) {
                if (isCorrect) {
                    stateIndicator = <CheckCircle className="text-green-500" />;
                } else if (isSelected) {
                    stateIndicator = <XCircle className="text-destructive" />;
                }
            }

            return (
              <div key={index} className={`flex items-center space-x-3 p-3 rounded-md border ${isAnswered && isCorrect ? 'border-green-500 bg-green-50' : ''} ${isAnswered && isSelected && !isCorrect ? 'border-destructive bg-red-50' : ''}`}>
                <RadioGroupItem value={String(index)} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-grow cursor-pointer">{option}</Label>
                {stateIndicator}
              </div>
            );
          })}
        </RadioGroup>
        <div className="mt-6">
          {!isAnswered ? (
            <Button onClick={handleCheckAnswer} disabled={selectedOption === null}>Check Answer</Button>
          ) : (
            <Button onClick={handleNextQuestion}>Next Question</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
