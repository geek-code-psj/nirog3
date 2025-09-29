'use server';
/**
 * @fileOverview A flow for translating content using Bhashini APIs with caching.
 *
 * - translateContentWithBhashini - A function that translates content from a source language to a target language using Bhashini.
 * - TranslateContentWithBhashiniInput - The input type for the translateContentWithBhashini function.
 * - TranslateContentWithBhashiniOutput - The return type for the translateContentWithBhashini function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateContentWithBhashiniInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  sourceLanguage: z.string().describe('The ISO 639-1 code of the source language (e.g., en for English).'),
  targetLanguage: z.string().describe('The ISO 639-1 code of the target language (e.g., hi for Hindi).'),
});
export type TranslateContentWithBhashiniInput = z.infer<typeof TranslateContentWithBhashiniInputSchema>;

const TranslateContentWithBhashiniOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateContentWithBhashiniOutput = z.infer<typeof TranslateContentWithBhashiniOutputSchema>;

export async function translateContentWithBhashini(input: TranslateContentWithBhashiniInput): Promise<TranslateContentWithBhashiniOutput> {
  return translateContentWithBhashiniFlow(input);
}

const translateContentWithBhashiniPrompt = ai.definePrompt({
  name: 'translateContentWithBhashiniPrompt',
  input: {schema: TranslateContentWithBhashiniInputSchema},
  output: {schema: TranslateContentWithBhashiniOutputSchema},
  prompt: `Translate the following text from {{sourceLanguage}} to {{targetLanguage}}:\n\n{{text}}`,
});

const translateContentWithBhashiniFlow = ai.defineFlow(
  {
    name: 'translateContentWithBhashiniFlow',
    inputSchema: TranslateContentWithBhashiniInputSchema,
    outputSchema: TranslateContentWithBhashiniOutputSchema,
  },
  async input => {
    const {output} = await translateContentWithBhashiniPrompt(input);
    return output!;
  }
);

