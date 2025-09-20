'use server';

/**
 * @fileOverview Summarizes lesson content from a given URL.
 *
 * - generateLessonSummary - A function that takes a URL and returns a summary of the content.
 * - GenerateLessonSummaryInput - The input type for the generateLessonSummary function.
 * - GenerateLessonSummaryOutput - The return type for the generateLessonSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLessonSummaryInputSchema = z.object({
  url: z.string().describe('URL of the lesson content to summarize.'),
});
export type GenerateLessonSummaryInput = z.infer<typeof GenerateLessonSummaryInputSchema>;

const GenerateLessonSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the lesson content.'),
});
export type GenerateLessonSummaryOutput = z.infer<typeof GenerateLessonSummaryOutputSchema>;

export async function generateLessonSummary(input: GenerateLessonSummaryInput): Promise<GenerateLessonSummaryOutput> {
  return generateLessonSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLessonSummaryPrompt',
  input: {schema: GenerateLessonSummaryInputSchema},
  output: {schema: GenerateLessonSummaryOutputSchema},
  prompt: `You are an expert teacher summarizing lesson content for other teachers.

  Summarize the content found at the following URL:
  {{{url}}}
  Make the summary concise and informative so that a teacher can quickly understand the content and determine if it's relevant to their lesson plan.`,
});

const generateLessonSummaryFlow = ai.defineFlow(
  {
    name: 'generateLessonSummaryFlow',
    inputSchema: GenerateLessonSummaryInputSchema,
    outputSchema: GenerateLessonSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
