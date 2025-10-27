// This file is responsible for suggesting administrative actions for circle leaders based on recent trends.

'use server';

/**
 * @fileOverview An AI tool that suggests administrative actions for circle leaders based on recent trends.
 *
 * - suggestAdminActions - A function that suggests administrative actions for circle leaders.
 * - SuggestAdminActionsInput - The input type for the suggestAdminActions function.
 * - SuggestAdminActionsOutput - The return type for the suggestAdminActions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAdminActionsInputSchema = z.object({
  circleId: z.string().describe('The ID of the circle to analyze.'),
  recentActivity: z.string().describe('A description of recent activity within the circle, including prayer completion rates, message frequency, and member participation.'),
  currentSettings: z.string().describe('The current settings of the circle, including privacy settings, notification preferences, and admin roles.'),
});
export type SuggestAdminActionsInput = z.infer<typeof SuggestAdminActionsInputSchema>;

const SuggestAdminActionsOutputSchema = z.object({
  suggestedActions: z.array(
    z.string().describe('A list of suggested administrative actions for the circle leader to consider.')
  ).describe('Suggested administrative actions based on recent trends.'),
  rationale: z.string().describe('The rationale behind the suggested actions, explaining why they might be beneficial for the circle.'),
});
export type SuggestAdminActionsOutput = z.infer<typeof SuggestAdminActionsOutputSchema>;

export async function suggestAdminActions(input: SuggestAdminActionsInput): Promise<SuggestAdminActionsOutput> {
  return suggestAdminActionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAdminActionsPrompt',
  input: {schema: SuggestAdminActionsInputSchema},
  output: {schema: SuggestAdminActionsOutputSchema},
  prompt: `You are an AI assistant that helps circle leaders manage their prayer circles effectively.

  Based on the recent activity, current settings, and circle information, suggest administrative actions that the circle leader should consider.
  Explain the rationale behind each suggested action.

  Circle ID: {{{circleId}}}
  Recent Activity: {{{recentActivity}}}
  Current Settings: {{{currentSettings}}}

  Consider suggesting actions such as:
  - Adjusting notification settings to improve member engagement.
  - Promoting active members to co-owners to help with circle management.
  - Modifying privacy settings to attract more members.
  - Addressing any identified issues or conflicts within the circle.

  Provide the output in a structured format with suggested actions and a clear rationale.
  `,
});

const suggestAdminActionsFlow = ai.defineFlow(
  {
    name: 'suggestAdminActionsFlow',
    inputSchema: SuggestAdminActionsInputSchema,
    outputSchema: SuggestAdminActionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
