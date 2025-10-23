import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { fetchQuizById, submitQuiz } from '../store/slices/quizSlice';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import toast from 'react-hot-toast';

export default function TakeQuiz() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentQuiz, isLoading } = useSelector((state) => state.quiz);
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    dispatch(fetchQuizById(id));
  }, [dispatch, id]);

  const onSubmit = async (data) => {
    const answers = currentQuiz.questions.map((_, index) => ({
      answer: data[`question_${index}`],
    }));

    const result = await dispatch(submitQuiz({ id, answers }));
    if (submitQuiz.fulfilled.match(result)) {
      toast.success('Quiz submitted successfully!');
      navigate(`/quiz/${id}/result`);
    } else {
      toast.error('Failed to submit quiz');
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (!currentQuiz) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <p className="text-muted-foreground">Quiz not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{currentQuiz.title}</h1>
        <p className="text-muted-foreground">
          Answer all questions and submit to see your results
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {currentQuiz.questions.map((question, index) => (
          <Card key={question._id}>
            <CardHeader>
              <CardTitle className="text-lg">
                Question {index + 1}
              </CardTitle>
              <CardDescription>{question.questionText}</CardDescription>
            </CardHeader>
            <CardContent>
              {question.type === 'MCQ' && (
                <RadioGroup>
                  {question.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="flex items-center space-x-2">
                      <RadioGroupItem
                        value={option}
                        id={`q${index}_opt${optionIndex}`}
                        {...register(`question_${index}`, {
                          required: 'Please select an answer',
                        })}
                      />
                      <Label htmlFor={`q${index}_opt${optionIndex}`} className="cursor-pointer flex-1">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {question.type === 'TrueFalse' && (
                <RadioGroup>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="True"
                      id={`q${index}_true`}
                      {...register(`question_${index}`, {
                        required: 'Please select an answer',
                      })}
                    />
                    <Label htmlFor={`q${index}_true`} className="cursor-pointer flex-1">
                      True
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="False"
                      id={`q${index}_false`}
                      {...register(`question_${index}`, {
                        required: 'Please select an answer',
                      })}
                    />
                    <Label htmlFor={`q${index}_false`} className="cursor-pointer flex-1">
                      False
                    </Label>
                  </div>
                </RadioGroup>
              )}

              {question.type === 'Text' && (
                <Input
                  placeholder="Type your answer here"
                  {...register(`question_${index}`, {
                    required: 'Please provide an answer',
                  })}
                />
              )}

              {errors[`question_${index}`] && (
                <p className="text-sm text-destructive mt-2">
                  {errors[`question_${index}`].message}
                </p>
              )}
            </CardContent>
          </Card>
        ))}

        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
          {isLoading ? 'Submitting...' : 'Submit Quiz'}
        </Button>
      </form>
    </div>
  );
}

