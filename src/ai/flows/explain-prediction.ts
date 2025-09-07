// src/ai/flows/explain-prediction.ts
'use server';
/**
 * @fileOverview A flow that explains the PCOS prediction results using GenAI.
 *
 * - explainPrediction - A function that explains the prediction results.
 * - ExplainPredictionInput - The input type for the explainPrediction function.
 * - ExplainPredictionOutput - The return type for the explainPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainPredictionInputSchema = z.object({
  iBetaHCG: z.number().describe('The value of I beta-HCG (mIU/mL).'),
  iiBetaHCG: z.number().describe('The value of II beta-HCG (mIU/mL).'),
  amh: z.number().describe('The value of AMH (ng/mL).'),
  prediction: z.number().describe('The PCOS prediction result (probability).'),
});
export type ExplainPredictionInput = z.infer<typeof ExplainPredictionInputSchema>;

const ExplainPredictionOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the PCOS prediction result.'),
});
export type ExplainPredictionOutput = z.infer<typeof ExplainPredictionOutputSchema>;

export async function explainPrediction(input: ExplainPredictionInput): Promise<ExplainPredictionOutput> {
  return explainPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPredictionPrompt',
  input: {schema: ExplainPredictionInputSchema},
  output: {schema: ExplainPredictionOutputSchema},
  prompt: `You are an AI expert specializing in explaining PCOS prediction results.

  Given the following input values and the prediction result, provide a concise and informative explanation of how these values contributed to the prediction.

  I beta-HCG (mIU/mL): {{{iBetaHCG}}}
  II beta-HCG (mIU/mL): {{{iiBetaHCG}}}
  AMH (ng/mL): {{{amh}}}
  Prediction: {{{prediction}}}

  Explanation:`,
});

const explainPredictionFlow = ai.defineFlow(
  {
    name: 'explainPredictionFlow',
    inputSchema: ExplainPredictionInputSchema,
    outputSchema: ExplainPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
