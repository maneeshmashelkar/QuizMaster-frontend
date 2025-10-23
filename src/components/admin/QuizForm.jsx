import { useForm, useFieldArray } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select } from '../ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Trash2, Plus } from 'lucide-react';

export default function QuizForm({ onSubmit, defaultValues, isLoading }) {
  const { register, control, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: defaultValues || {
      title: '',
      questions: [
        { questionText: '', type: 'MCQ', options: ['', ''], correctAnswer: '' }
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'questions',
  });

  const addQuestion = () => {
    append({ questionText: '', type: 'MCQ', options: ['', ''], correctAnswer: '' });
  };

  const addOption = (questionIndex) => {
    const currentOptions = watch(`questions.${questionIndex}.options`) || [];
    const newOptions = [...currentOptions, ''];
    const currentQuestions = watch('questions');
    currentQuestions[questionIndex].options = newOptions;
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Quiz Title</Label>
        <Input
          id="title"
          placeholder="Enter quiz title"
          {...register('title', {
            required: 'Title is required',
            minLength: { value: 3, message: 'Title must be at least 3 characters' },
          })}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Questions</h3>
          <Button type="button" onClick={addQuestion} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Question
          </Button>
        </div>

        {fields.map((field, questionIndex) => {
          const questionType = watch(`questions.${questionIndex}.type`);
          const options = watch(`questions.${questionIndex}.options`) || [];

          return (
            <Card key={field.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-base">
                  Question {questionIndex + 1}
                  {fields.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => remove(questionIndex)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Question Text</Label>
                  <Textarea
                    placeholder="Enter your question"
                    {...register(`questions.${questionIndex}.questionText`, {
                      required: 'Question text is required',
                    })}
                  />
                  {errors.questions?.[questionIndex]?.questionText && (
                    <p className="text-sm text-destructive">
                      {errors.questions[questionIndex].questionText.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Question Type</Label>
                  <Select {...register(`questions.${questionIndex}.type`)}>
                    <option value="MCQ">Multiple Choice</option>
                    <option value="TrueFalse">True/False</option>
                    <option value="Text">Text Answer</option>
                  </Select>
                </div>

                {questionType === 'MCQ' && (
                  <div className="space-y-2">
                    <Label>Options</Label>
                    {options.map((_, optionIndex) => (
                      <div key={optionIndex} className="flex gap-2">
                        <Input
                          placeholder={`Option ${optionIndex + 1}`}
                          {...register(`questions.${questionIndex}.options.${optionIndex}`, {
                            required: 'Option is required',
                          })}
                        />
                        {options.length > 2 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const newOptions = options.filter((_, i) => i !== optionIndex);
                              const currentQuestions = watch('questions');
                              currentQuestions[questionIndex].options = newOptions;
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addOption(questionIndex)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Option
                    </Button>
                  </div>
                )}

                {questionType === 'TrueFalse' && (
                  <div className="space-y-2">
                    <Label>Options</Label>
                    <div className="text-sm text-muted-foreground">
                      True/False (automatically set)
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Correct Answer</Label>
                  {questionType === 'MCQ' && (
                    <Select
                      {...register(`questions.${questionIndex}.correctAnswer`, {
                        required: 'Correct answer is required',
                      })}
                    >
                      <option value="">Select correct answer</option>
                      {options.map((opt, idx) => (
                        <option key={idx} value={opt}>
                          {opt || `Option ${idx + 1}`}
                        </option>
                      ))}
                    </Select>
                  )}
                  {questionType === 'TrueFalse' && (
                    <Select
                      {...register(`questions.${questionIndex}.correctAnswer`, {
                        required: 'Correct answer is required',
                      })}
                    >
                      <option value="">Select correct answer</option>
                      <option value="True">True</option>
                      <option value="False">False</option>
                    </Select>
                  )}
                  {questionType === 'Text' && (
                    <Input
                      placeholder="Enter correct answer"
                      {...register(`questions.${questionIndex}.correctAnswer`, {
                        required: 'Correct answer is required',
                      })}
                    />
                  )}
                  {errors.questions?.[questionIndex]?.correctAnswer && (
                    <p className="text-sm text-destructive">
                      {errors.questions[questionIndex].correctAnswer.message}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Saving...' : 'Save Quiz'}
      </Button>
    </form>
  );
}

