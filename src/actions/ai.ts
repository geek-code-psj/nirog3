'use server';

import { translateContentWithBhashini } from '@/ai/flows/translate-content-with-bhashini';
import { suggestSearchTerms } from '@/ai/flows/suggest-search-terms-from-symptoms';

export async function getTranslation(text: string, sourceLanguage: string, targetLanguage: string) {
  try {
    const result = await translateContentWithBhashini({ text, sourceLanguage, targetLanguage });
    return { translatedText: result.translatedText };
  } catch (error) {
    console.error('Translation failed:', error);
    return { error: 'Failed to translate text.' };
  }
}

export async function getSymptomSuggestions(symptom: string) {
    if (!symptom || symptom.length < 2) {
        return { suggestions: [] };
    }
    try {
        const result = await suggestSearchTerms({ symptom });
        return { suggestions: result.searchTerms };
    } catch (error) {
        console.error('Symptom suggestion failed:', error);
        return { error: 'Failed to get suggestions.' };
    }
}
