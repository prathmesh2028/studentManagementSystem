'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending learning materials to students based on their performance and progress.
 *
 * - recommendLearningMaterials - A function that takes student performance data and returns a list of recommended learning materials.
 * - RecommendLearningMaterialsInput - The input type for the recommendLearningMaterials function.
 * - RecommendLearningMaterialsOutput - The return type for the recommendLearningMaterials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendLearningMaterialsInputSchema = z.object({
  studentId: z.string().describe('The unique identifier of the student.'),
  courseName: z.string().describe('The name of the course.'),
  performanceSummary: z
    .string()
    .describe(
      'A summary of the student performance in the course, including areas of strength and weakness.'
    ),
  learningObjectives: z
    .string()
    .describe('The learning objectives for the course.'),
});

export type RecommendLearningMaterialsInput = z.infer<
  typeof RecommendLearningMaterialsInputSchema
>;

const RecommendedMaterialSchema = z.object({
  title: z.string().describe('The title of the learning material.'),
  type: z.string().describe('The type of learning material (e.g., video, article, practice quiz).'),
  url: z.string().url().describe('The URL of the learning material.'),
  reason: z.string().describe('Why this material is recommended for the student.'),
});

const RecommendLearningMaterialsOutputSchema = z.array(
  RecommendedMaterialSchema
);

export type RecommendLearningMaterialsOutput = z.infer<
  typeof RecommendLearningMaterialsOutputSchema
>;

export async function recommendLearningMaterials(
  input: RecommendLearningMaterialsInput
): Promise<RecommendLearningMaterialsOutput> {
  return recommendLearningMaterialsFlow(input);
}

const recommendLearningMaterialsPrompt = ai.definePrompt({
  name: 'recommendLearningMaterialsPrompt',
  input: {schema: RecommendLearningMaterialsInputSchema},
  output: {schema: RecommendLearningMaterialsOutputSchema},
  prompt: `You are an AI learning assistant. Your goal is to recommend learning materials to students based on their performance and progress.

  Here is the student's performance summary:
  {{performanceSummary}}

  The learning objectives for the course are:
  {{learningObjectives}}

  Recommend learning materials that will help the student improve their understanding of the course material. Explain why each material is recommended.

  Return a JSON array of learning materials. Each object in the array should have the following fields:
  - title: The title of the learning material.
  - type: The type of learning material (e.g., video, article, practice quiz).
  - url: The URL of the learning material.
  - reason: Why this material is recommended for the student.
  `,
});

const recommendLearningMaterialsFlow = ai.defineFlow(
  {
    name: 'recommendLearningMaterialsFlow',
    inputSchema: RecommendLearningMaterialsInputSchema,
    outputSchema: RecommendLearningMaterialsOutputSchema,
  },
  async input => {
    const {output} = await recommendLearningMaterialsPrompt(input);
    return output!;
  }
);
