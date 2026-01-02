'use server';

/**
 * @fileOverview An intelligent due date suggestion AI agent.
 *
 * - suggestDueDate - A function that suggests a due date for a task.
 * - SuggestDueDateInput - The input type for the suggestDueDate function.
 * - SuggestDueDateOutput - The return type for the suggestDueDate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDueDateInputSchema = z.object({
  taskDescription: z.string().describe('The description of the task.'),
  priority: z.enum(['High', 'Medium', 'Low']).describe('The priority of the task.'),
  historicalCompletionData: z.string().describe('Historical data about the user\'s task completion rates and times.'),
});
export type SuggestDueDateInput = z.infer<typeof SuggestDueDateInputSchema>;

const SuggestDueDateOutputSchema = z.object({
  suggestedDueDate: z.string().describe('The suggested due date for the task, in ISO 8601 format (YYYY-MM-DD).'),
  reasoning: z.string().describe('The reasoning behind the suggested due date.'),
});
export type SuggestDueDateOutput = z.infer<typeof SuggestDueDateOutputSchema>;

export async function suggestDueDate(input: SuggestDueDateInput): Promise<SuggestDueDateOutput> {
  return suggestDueDateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDueDatePrompt',
  input: {schema: SuggestDueDateInputSchema},
  output: {schema: SuggestDueDateOutputSchema},
  prompt: `You are an AI assistant that suggests optimal due dates for tasks. 

  You will analyze the task description, its priority, and the user's historical task completion data to suggest a due date. The due date MUST be in ISO 8601 format (YYYY-MM-DD).
  
  Task Description: {{{taskDescription}}}
  Priority: {{{priority}}}
  Historical Completion Data: {{{historicalCompletionData}}}
  
  Consider all factors to provide a realistic and achievable suggested due date.
  Also provide a short explanation about the reasoning behind the date.
  `,
});

const suggestDueDateFlow = ai.defineFlow(
  {
    name: 'suggestDueDateFlow',
    inputSchema: SuggestDueDateInputSchema,
    outputSchema: SuggestDueDateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
