
'use server';

import { generateLessonSummary } from '@/ai/flows/generate-lesson-summary';

export async function getSummary(url: string) {
  if (!url) {
    return { error: 'No URL provided.' };
  }

  try {
    const result = await generateLessonSummary({ url });
    return { summary: result.summary };
  } catch (error) {
    console.error('Error generating summary:', error);
    return { error: 'No se pudo generar el resumen. Por favor, inténtalo de nuevo.' };
  }
}
