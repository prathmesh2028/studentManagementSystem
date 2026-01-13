'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateAssignments, GenerateAssignmentsOutput } from '@/ai/flows/generate-assignments';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  courseMaterial: z.string().min(20, { message: 'Please provide more detailed course material.' }),
  studentLevel: z.string().min(1, { message: 'Please select a student level.' }),
  assignmentType: z.string().min(1, { message: 'Please select an assignment type.' }),
  numberOfAssignments: z.coerce.number().min(1).max(10),
});

export default function TeacherAIToolsPage() {
  const [generatedAssignments, setGeneratedAssignments] = useState<GenerateAssignmentsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      courseMaterial: '',
      studentLevel: 'undergraduate',
      assignmentType: 'quiz',
      numberOfAssignments: 3,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedAssignments(null);
    try {
      const result = await generateAssignments(values);
      setGeneratedAssignments(result);
    } catch (error) {
      console.error('Failed to generate assignments:', error);
      // Here you could use a toast notification to show the error
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">AI Tools for Educators</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Assignment Generator</CardTitle>
            <CardDescription>
              Automatically create assignments based on your course material.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="courseMaterial"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Course Material</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Paste your course material, lecture notes, or a topic summary here." {...field} rows={6} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid sm:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="studentLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Student Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="high-school">High School</SelectItem>
                            <SelectItem value="undergraduate">Undergraduate</SelectItem>
                            <SelectItem value="graduate">Graduate</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="assignmentType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Assignment Type</FormLabel>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="quiz">Quiz</SelectItem>
                            <SelectItem value="essay-prompt">Essay Prompt</SelectItem>
                            <SelectItem value="project-idea">Project Idea</SelectItem>
                            <SelectItem value="discussion-question">Discussion Question</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                   <FormField
                      control={form.control}
                      name="numberOfAssignments"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Number</FormLabel>
                          <FormControl>
                            <Input type="number" min="1" max="10" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Assignments
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Generated Output</h2>
          {isLoading && (
             <Card className="flex flex-col items-center justify-center p-8 min-h-[300px] border-dashed">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Generating assignments...</p>
             </Card>
          )}
          {!isLoading && !generatedAssignments && (
            <Card className="flex flex-col items-center justify-center p-8 min-h-[300px] border-dashed">
              <Sparkles className="h-8 w-8 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">Your generated assignments will appear here.</p>
            </Card>
          )}
          {generatedAssignments && (
             <Card className="min-h-[300px]">
                <CardHeader>
                    <CardTitle>Generated Assignments</CardTitle>
                </CardHeader>
                <CardContent>
                    <ol className="list-decimal list-inside space-y-4">
                        {generatedAssignments.assignments.map((assignment, index) => (
                           <li key={index} className="pl-2">{assignment}</li>
                        ))}
                    </ol>
                </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
