import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-search-terms-from-symptoms.ts';
import '@/ai/flows/summarize-doctor-reviews.ts';
import '@/ai/flows/translate-content-with-bhashini.ts';
import '@/ai/flows/extract-text-from-uploaded-reports.ts';
import '@/ai/flows/generate-soap-notes.ts';