import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { CheckCircle, XCircle, Home, BookOpen } from 'lucide-react';

export default function QuizResult() {
  const navigate = useNavigate();
  const { currentResult } = useSelector((state) => state.quiz);

  useEffect(() => {
    if (!currentResult) {
      navigate('/quizzes');
    }
  }, [currentResult, navigate]);

  if (!currentResult) {
    return null;
  }

  const { result, correctAnswers } = currentResult;
  const percentage = result.percentage;

  const getMessage = (percentage) => {
    if (percentage >= 90) return { text: 'Excellent work!', variant: 'default' };
    if (percentage >= 75) return { text: 'Great job!', variant: 'default' };
    if (percentage >= 60) return { text: 'Good effort!', variant: 'secondary' };
    return { text: 'Keep practicing!', variant: 'destructive' };
  };

  const message = getMessage(percentage);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="mb-8">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-4xl font-bold text-primary">{percentage}%</span>
          </div>
          <CardTitle className="text-3xl">{message.text}</CardTitle>
          <CardDescription className="text-lg">
            You scored {result.score} out of {result.totalQuestions}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Badge variant={message.variant} className="text-lg px-6 py-2">
            {percentage >= 60 ? 'Passed' : 'Failed'}
          </Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Answer Review</CardTitle>
          <CardDescription>
            See how you did on each question
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">Q#</TableHead>
                <TableHead>Question</TableHead>
                <TableHead>Your Answer</TableHead>
                <TableHead>Correct Answer</TableHead>
                <TableHead className="w-20 text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {correctAnswers.map((answer, index) => {
                const userAnswer = result.answers?.[index];
                const isCorrect = userAnswer?.isCorrect;

                return (
                  <TableRow key={answer.questionId}>
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell>{answer.questionText}</TableCell>
                    <TableCell className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                      {userAnswer?.answer || '-'}
                    </TableCell>
                    <TableCell className="font-medium text-green-600">
                      {answer.correctAnswer}
                    </TableCell>
                    <TableCell className="text-center">
                      {isCorrect !== undefined ? (
                        isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-green-500 inline-block" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500 inline-block" />
                        )
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="mt-8 flex gap-4 justify-center">
        <Link to="/">
          <Button variant="outline">
            <Home className="h-4 w-4 mr-2" />
            Go Home
          </Button>
        </Link>
        <Link to="/quizzes">
          <Button>
            <BookOpen className="h-4 w-4 mr-2" />
            Take Another Quiz
          </Button>
        </Link>
      </div>
    </div>
  );
}

