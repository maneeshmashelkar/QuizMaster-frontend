import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminQuizzes, createQuiz, updateQuiz, deleteQuiz } from '../store/slices/quizSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import QuizForm from '../components/admin/QuizForm';
import toast from 'react-hot-toast';
import { Edit, Trash2, Plus } from 'lucide-react';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { adminQuizzes, isLoading } = useSelector((state) => state.quiz);
  const { adminData } = useSelector((state) => state.auth);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  useEffect(() => {
    dispatch(fetchAdminQuizzes());
  }, [dispatch]);

  const handleCreateQuiz = async (data) => {
    const formattedData = {
      ...data,
      questions: data.questions.map(q => ({
        ...q,
        options: q.type === 'TrueFalse' ? ['True', 'False'] : q.type === 'Text' ? [] : q.options,
      })),
    };

    const result = await dispatch(createQuiz(formattedData));
    if (createQuiz.fulfilled.match(result)) {
      toast.success('Quiz created successfully!');
    } else {
      toast.error('Failed to create quiz');
    }
  };

  const handleUpdateQuiz = async (data) => {
    const formattedData = {
      ...data,
      questions: data.questions.map(q => ({
        ...q,
        options: q.type === 'TrueFalse' ? ['True', 'False'] : q.type === 'Text' ? [] : q.options,
      })),
    };

    const result = await dispatch(updateQuiz({ id: selectedQuiz._id, data: formattedData }));
    if (updateQuiz.fulfilled.match(result)) {
      toast.success('Quiz updated successfully!');
      setEditDialogOpen(false);
      setSelectedQuiz(null);
    } else {
      toast.error('Failed to update quiz');
    }
  };

  const handleDeleteQuiz = async () => {
    const result = await dispatch(deleteQuiz(selectedQuiz._id));
    if (deleteQuiz.fulfilled.match(result)) {
      toast.success('Quiz deleted successfully!');
      setDeleteDialogOpen(false);
      setSelectedQuiz(null);
    } else {
      toast.error('Failed to delete quiz');
    }
  };

  const openEditDialog = (quiz) => {
    setSelectedQuiz(quiz);
    setEditDialogOpen(true);
  };

  const openDeleteDialog = (quiz) => {
    setSelectedQuiz(quiz);
    setDeleteDialogOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {adminData?.name}!</p>
      </div>

      <Tabs defaultValue="my-quizzes">
        <TabsList>
          <TabsTrigger value="my-quizzes">My Quizzes</TabsTrigger>
          <TabsTrigger value="create-quiz">Create New Quiz</TabsTrigger>
        </TabsList>

        <TabsContent value="my-quizzes" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Quizzes</CardTitle>
              <CardDescription>
                Manage all your created quizzes
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">Loading...</div>
              ) : adminQuizzes.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No quizzes created yet. Create your first quiz!
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Questions</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {adminQuizzes.map((quiz) => (
                      <TableRow key={quiz._id}>
                        <TableCell className="font-medium">{quiz.title}</TableCell>
                        <TableCell>{quiz.questions?.length || 0}</TableCell>
                        <TableCell>{new Date(quiz.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEditDialog(quiz)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => openDeleteDialog(quiz)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="create-quiz" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Quiz</CardTitle>
              <CardDescription>
                Add questions and configure your quiz
              </CardDescription>
            </CardHeader>
            <CardContent>
              <QuizForm onSubmit={handleCreateQuiz} isLoading={isLoading} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" onClose={() => setEditDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>Edit Quiz</DialogTitle>
            <DialogDescription>
              Update your quiz details and questions
            </DialogDescription>
          </DialogHeader>
          {selectedQuiz && (
            <QuizForm
              onSubmit={handleUpdateQuiz}
              defaultValues={selectedQuiz}
              isLoading={isLoading}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent onClose={() => setDeleteDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>Delete Quiz</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedQuiz?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteQuiz} disabled={isLoading}>
              {isLoading ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

