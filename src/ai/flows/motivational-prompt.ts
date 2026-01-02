'use server';

/**
 * @fileOverview A motivational prompt AI agent.
 *
 * - getMotivationalPrompt - A function that returns a motivational prompt.
 * - MotivationalPromptOutput - The return type for the getMotivationalPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalPromptOutputSchema = z.object({
  prompt: z.string().describe('A short motivational prompt for the user.'),
});
export type MotivationalPromptOutput = z.infer<typeof MotivationalPromptOutputSchema>;

export async function getMotivationalPrompt(): Promise<MotivationalPromptOutput> {
  return motivationalPromptFlow();
}

const prompt = ai.definePrompt({
  name: 'motivationalPrompt',
  output: {schema: MotivationalPromptOutputSchema},
  prompt: `You are a helpful assistant whose job is to provide the user with a short, one-sentence motivational message. The goal is to encourage the user to be productive and feel good about their work.

Here is your motivational prompt:

{{ generatePrompt }}`, 
  model: 'googleai/gemini-2.5-flash',
});

const motivationalPromptFlow = ai.defineFlow(
  {
    name: 'motivationalPromptFlow',
    outputSchema: MotivationalPromptOutputSchema,
  },
  async () => {
    const {output} = await prompt({
      generatePrompt: '',
    });
    return output!;
  }
);
