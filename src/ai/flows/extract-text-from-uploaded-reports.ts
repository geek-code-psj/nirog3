'use server';

/**
 * @fileOverview Extracts text from uploaded medical reports using OCR.
 *
 * - extractTextFromReport - A function that extracts text from a medical report.
 * - ExtractTextFromReportInput - The input type for the extractTextFromReport function.
 * - ExtractTextFromReportOutput - The return type for the extractTextFromReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractTextFromReportInputSchema = z.object({
  reportDataUri: z
    .string()
    .describe(
      "A medical report (PDF or image), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractTextFromReportInput = z.infer<typeof ExtractTextFromReportInputSchema>;

const ExtractTextFromReportOutputSchema = z.object({
  extractedText: z.string().describe('The extracted text from the medical report.'),
});
export type ExtractTextFromReportOutput = z.infer<typeof ExtractTextFromReportOutputSchema>;

export async function extractTextFromReport(
  input: ExtractTextFromReportInput
): Promise<ExtractTextFromReportOutput> {
  return extractTextFromReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractTextFromReportPrompt',
  input: {schema: ExtractTextFromReportInputSchema},
  output: {schema: ExtractTextFromReportOutputSchema},
  prompt: `You are an expert OCR reader for medical reports.

  Extract all the text from the provided medical report.

  Medical Report: {{media url=reportDataUri}}`,
});

const extractTextFromReportFlow = ai.defineFlow(
  {
    name: 'extractTextFromReportFlow',
    inputSchema: ExtractTextFromReportInputSchema,
    outputSchema: ExtractTextFromReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
