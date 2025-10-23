import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchUserResults } from '../store/slices/resultSlice';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { BookOpen, TrendingUp } from 'lucide-react';

export default function UserDashboard() {
  const dispatch = useDispatch();
  const { userResults, isLoading } = useSelector((state) => state.result);
  const { userData } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchUserResults());
  }, [dispatch]);

  const getPercentage = (score, total) => {
    return Math.round((score / total) * 100);
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { text: 'Excellent', variant: 'default' };
    if (percentage >= 75) return { text: 'Good', variant: 'secondary' };
    if (percentage >= 60) return { text: 'Fair', variant: 'outline' };
    return { text: 'Needs Improvement', variant: 'destructive' };
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">User Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {userData?.name}!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Quizzes Taken</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userResults.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {userResults.length > 0
                ? Math.round(
                    userResults.reduce(
                      (acc, r) => acc + (r.score / r.totalQuestions) * 100,
                      0
                    ) / userResults.length
                  )
                : 0}
              %
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Quiz History</CardTitle>
          <CardDescription>
            View all the quizzes you've taken and your scores
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Loading...</div>
          ) : userResults.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                You haven't taken any quizzes yet.
              </p>
              <Link to="/quizzes">
                <Button>Browse Quizzes</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {userResults.map((result) => {
                const percentage = getPercentage(result.score, result.totalQuestions);
                const grade = getGrade(percentage);

                return (
                  <Card key={result._id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 className="font-semibold">{result.quizId?.title || 'Quiz'}</h3>
                          <p className="text-sm text-muted-foreground">
                            Taken on {new Date(result.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right space-y-2">
                          <div className="text-2xl font-bold">
                            {result.score}/{result.totalQuestions}
                          </div>
                          <Badge variant={grade.variant}>{percentage}% - {grade.text}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-6 text-center">
        <Link to="/quizzes">
          <Button size="lg">
            <BookOpen className="h-4 w-4 mr-2" />
            Browse More Quizzes
          </Button>
        </Link>
      </div>
    </div>
  );
}

