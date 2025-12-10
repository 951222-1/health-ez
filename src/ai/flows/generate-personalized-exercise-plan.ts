'use server';
/**
 * @fileOverview This file defines the generatePersonalizedExercisePlan flow, which generates a personalized exercise plan based on patient data.
 *
 * - generatePersonalizedExercisePlan - A function that generates a personalized exercise plan.
 * - GeneratePersonalizedExercisePlanInput - The input type for the generatePersonalizedExercisePlan function.
 * - GeneratePersonalizedExercisePlanOutput - The return type for the generatePersonalizedExercisePlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedExercisePlanInputSchema = z.object({
  painLevel: z
    .number()
    .describe('The patient pain level on a scale of 0-10 (VAS).'),
  fatigueLevel: z
    .number()
    .describe('The patient fatigue level on a scale of 0-10 (RPE).'),
  riskFactors: z.string().describe('The patient risk factors (e.g., osteoporosis).'),
  recoveryProgress: z
    .number()
    .describe('The patient recovery progress as a percentage.'),
});
export type GeneratePersonalizedExercisePlanInput = z.infer<
  typeof GeneratePersonalizedExercisePlanInputSchema
>;

const GeneratePersonalizedExercisePlanOutputSchema = z.object({
  exercisePlan: z
    .string()
    .describe('The generated personalized exercise plan.'),
});
export type GeneratePersonalizedExercisePlanOutput = z.infer<
  typeof GeneratePersonalizedExercisePlanOutputSchema
>;

export async function generatePersonalizedExercisePlan(
  input: GeneratePersonalizedExercisePlanInput
): Promise<GeneratePersonalizedExercisePlanOutput> {
  return generatePersonalizedExercisePlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedExercisePlanPrompt',
  input: {schema: GeneratePersonalizedExercisePlanInputSchema},
  output: {schema: GeneratePersonalizedExercisePlanOutputSchema},
  prompt: `You are an AI assistant that generates personalized exercise plans for patients undergoing rehabilitation.

  Consider the following factors when generating the plan:

  - Pain level (0-10): {{{painLevel}}}
  - Fatigue level (0-10): {{{fatigueLevel}}}
  - Risk factors: {{{riskFactors}}}
  - Recovery progress: {{{recoveryProgress}}}%

  The exercise plan should be tailored to the patient specific needs and limitations. It should include a variety of exercises with varying intensities. If the patient reports high pain or fatigue levels, suggest rest or low-intensity exercises.

  Generate a detailed and easy-to-understand exercise plan:

  Exercise Plan:`,
});

const generatePersonalizedExercisePlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedExercisePlanFlow',
    inputSchema: GeneratePersonalizedExercisePlanInputSchema,
    outputSchema: GeneratePersonalizedExercisePlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
