import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchPublicQuizzes } from '../store/slices/quizSlice';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { BookOpen, Clock } from 'lucide-react';

export default function QuizList() {
  const dispatch = useDispatch();
  const { publicQuizzes, isLoading } = useSelector((state) => state.quiz);

  useEffect(() => {
    dispatch(fetchPublicQuizzes());
  }, [dispatch]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Available Quizzes</h1>
        <p className="text-muted-foreground">
          Choose a quiz to test your knowledge
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading quizzes...</p>
        </div>
      ) : publicQuizzes.length === 0 ? (
        <div className="text-center py-16">
          <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">No quizzes available at the moment.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publicQuizzes.map((quiz) => (
            <Card key={quiz._id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{quiz.title}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Created {new Date(quiz.createdAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Test your knowledge with this quiz
                </p>
              </CardContent>
              <CardFooter>
                <Link to={`/quiz/${quiz._id}`} className="w-full">
                  <Button className="w-full">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Take Quiz
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

