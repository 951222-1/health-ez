'use server';
/**
 * @fileOverview An AI agent that provides suggestions for therapists based on patient data.
 *
 * - provideAiSuggestionsForTherapists - A function that provides AI suggestions for therapists.
 * - ProvideAiSuggestionsForTherapistsInput - The input type for the provideAiSuggestionsForTherapists function.
 * - ProvideAiSuggestionsForTherapistsOutput - The return type for the provideAiSuggestionsForTherapists function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideAiSuggestionsForTherapistsInputSchema = z.object({
  patientName: z.string().describe('The name of the patient.'),
  vas: z.number().describe('The patient\'s pain level (VAS score).'),
  rpe: z.number().describe('The patient\'s rate of perceived exertion (RPE).'),
  condition: z.string().describe('The patient\'s medical condition.'),
  riskFactors: z.string().describe('Any risk factors the patient has.'),
  currentPlan: z.string().describe('The patient\'s current exercise plan.'),
  therapistName: z.string().describe('The name of the therapist.'),
  role: z.string().describe('The role of the therapist (e.g., doctor, PT, coach).'),
});

export type ProvideAiSuggestionsForTherapistsInput = z.infer<
  typeof ProvideAiSuggestionsForTherapistsInputSchema
>;

const ProvideAiSuggestionsForTherapistsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('AI-generated suggestions for the therapist to consider.'),
  reasoning: z.string().describe('The AI\'s reasoning behind the suggestions.'),
});

export type ProvideAiSuggestionsForTherapistsOutput = z.infer<
  typeof ProvideAiSuggestionsForTherapistsOutputSchema
>;

export async function provideAiSuggestionsForTherapists(
  input: ProvideAiSuggestionsForTherapistsInput
): Promise<ProvideAiSuggestionsForTherapistsOutput> {
  return provideAiSuggestionsForTherapistsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideAiSuggestionsForTherapistsPrompt',
  input: {schema: ProvideAiSuggestionsForTherapistsInputSchema},
  output: {schema: ProvideAiSuggestionsForTherapistsOutputSchema},
  prompt: `You are an AI assistant that provides suggestions for therapists.

  Consider the following information about the patient:
  - Patient Name: {{{patientName}}}
  - Pain Level (VAS): {{{vas}}}
  - Perceived Exertion (RPE): {{{rpe}}}
  - Condition: {{{condition}}}
  - Risk Factors: {{{riskFactors}}}
  - Current Exercise Plan: {{{currentPlan}}}
  - Therapist Name: {{{therapistName}}}
  - Therapist Role: {{{role}}}

  Based on this information, provide suggestions for the therapist to consider when reviewing and approving a draft plan of action for the patient.  Explain your reasoning.

  Output the suggestions and reasoning in a structured format.

  Suggestions:
  {{suggestions}}

  Reasoning:
  {{reasoning}}`,
});

const provideAiSuggestionsForTherapistsFlow = ai.defineFlow(
  {
    name: 'provideAiSuggestionsForTherapistsFlow',
    inputSchema: ProvideAiSuggestionsForTherapistsInputSchema,
    outputSchema: ProvideAiSuggestionsForTherapistsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
