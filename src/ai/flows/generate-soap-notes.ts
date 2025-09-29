'use server';

/**
 * @fileOverview Generates SOAP (Subjective, Objective, Assessment, Plan) notes based on the consultation.
 *
 * - generateSoapNotes - A function that generates SOAP notes.
 * - GenerateSoapNotesInput - The input type for the generateSoapNotes function.
 * - GenerateSoapNotesOutput - The return type for the generateSoapNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSoapNotesInputSchema = z.object({
  subjective: z.string().describe('The subjective information from the patient.'),
  objective: z.string().describe('The objective information from the examination.'),
  assessment: z.string().describe('The assessment of the patient.'),
});
export type GenerateSoapNotesInput = z.infer<typeof GenerateSoapNotesInputSchema>;

const GenerateSoapNotesOutputSchema = z.object({
  soapNotes: z.string().describe('The generated SOAP notes.'),
});
export type GenerateSoapNotesOutput = z.infer<typeof GenerateSoapNotesOutputSchema>;

export async function generateSoapNotes(
  input: GenerateSoapNotesInput
): Promise<GenerateSoapNotesOutput> {
  return generateSoapNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSoapNotesPrompt',
  input: {schema: GenerateSoapNotesInputSchema},
  output: {schema: GenerateSoapNotesOutputSchema},
  prompt: `You are an expert medical note generator, specializing in SOAP notes.

  Generate SOAP notes based on the following information:

  Subjective: {{{subjective}}}
  Objective: {{{objective}}}
  Assessment: {{{assessment}}}

  SOAP Notes:`,
});

const generateSoapNotesFlow = ai.defineFlow(
  {
    name: 'generateSoapNotesFlow',
    inputSchema: GenerateSoapNotesInputSchema,
    outputSchema: GenerateSoapNotesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
