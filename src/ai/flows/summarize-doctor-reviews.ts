'use server';

/**
 * @fileOverview Summarizes doctor reviews to provide a quick understanding of general sentiment.
 *
 * - summarizeDoctorReviews - A function that summarizes doctor reviews.
 * - SummarizeDoctorReviewsInput - The input type for the summarizeDoctorReviews function.
 * - SummarizeDoctorReviewsOutput - The return type for the summarizeDoctorReviews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDoctorReviewsInputSchema = z.object({
  reviews: z.string().describe('The reviews of the doctor.'),
});
export type SummarizeDoctorReviewsInput = z.infer<typeof SummarizeDoctorReviewsInputSchema>;

const SummarizeDoctorReviewsOutputSchema = z.object({
  summary: z.string().describe('A summary of the doctor reviews.'),
});
export type SummarizeDoctorReviewsOutput = z.infer<typeof SummarizeDoctorReviewsOutputSchema>;

export async function summarizeDoctorReviews(
  input: SummarizeDoctorReviewsInput
): Promise<SummarizeDoctorReviewsOutput> {
  return summarizeDoctorReviewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDoctorReviewsPrompt',
  input: {schema: SummarizeDoctorReviewsInputSchema},
  output: {schema: SummarizeDoctorReviewsOutputSchema},
  prompt: `You are an expert summarizer specializing in doctor reviews.

  Summarize the following reviews of a doctor, and provide a short summary of the general sentiment.

  Reviews: {{{reviews}}}`,
});

const summarizeDoctorReviewsFlow = ai.defineFlow(
  {
    name: 'summarizeDoctorReviewsFlow',
    inputSchema: SummarizeDoctorReviewsInputSchema,
    outputSchema: SummarizeDoctorReviewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
