import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Shield, User, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Welcome to QuizMaster
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create, manage, and take quizzes with ease. Whether you're an admin creating quizzes or a user testing your knowledge, we've got you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>I'm an Admin</CardTitle>
              <CardDescription>
                Create and manage quizzes for your users
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <div>
              <Link to="/admin/login">
                <Button className="w-full" variant="default">
                  Admin Login
                </Button>
              </Link>
              </div>
              <div>
              <Link to="/admin/register">
                <Button className="w-full" variant="outline">
                  Admin Register
                </Button>
              </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                <User className="h-8 w-8 text-blue-500" />
              </div>
              <CardTitle>I'm a User</CardTitle>
              <CardDescription>
                Take quizzes and track your progress
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <div>
              <Link to="/user/login">
                <Button className="w-full" variant="default">
                  User Login
                </Button>
              </Link>
              </div>
              <div>
                <Link to="/user/register">
                  <Button className="w-full" variant="outline">
                    User Register
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                <Globe className="h-8 w-8 text-green-500" />
              </div>
              <CardTitle>Browse Quizzes</CardTitle>
              <CardDescription>
                Take quizzes anonymously without signing up
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div>
              <Link to="/quizzes">
                <Button className="w-full" variant="default">
                  View All Quizzes
                </Button>
              </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-8">Features</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold mb-2">Multiple Question Types</h3>
              <p className="text-sm text-muted-foreground">
                Support for MCQ, True/False, and Text questions
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Real-time Results</h3>
              <p className="text-sm text-muted-foreground">
                Get instant feedback with detailed scoring
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Anonymous or Authenticated</h3>
              <p className="text-sm text-muted-foreground">
                Take quizzes with or without creating an account
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

