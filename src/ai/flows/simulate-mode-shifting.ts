'use server';

/**
 * @fileOverview Simulates the impact of shifting shipment modes on CO₂ emissions.
 *
 * - simulateModeShifting - A function that handles the simulation process.
 * - SimulateModeShiftingInput - The input type for the simulateModeShifting function.
 * - SimulateModeShiftingOutput - The return type for the simulateModeShifting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateModeShiftingInputSchema = z.object({
  origin: z.string().describe('The origin location of the shipment.'),
  destination: z.string().describe('The destination location of the shipment.'),
  currentMode: z.string().describe('The current mode of transportation (e.g., air, sea, truck).'),
  newMode: z.string().describe('The proposed new mode of transportation (e.g., air, sea, truck).'),
  weightKg: z.number().describe('The weight of the shipment in kilograms.'),
});
export type SimulateModeShiftingInput = z.infer<typeof SimulateModeShiftingInputSchema>;

const SimulateModeShiftingOutputSchema = z.object({
  currentEmissions: z.number().describe('The estimated CO₂ emissions for the current shipment mode in kg.'),
  newEmissions: z.number().describe('The estimated CO₂ emissions for the new shipment mode in kg.'),
  emissionsDifference: z
    .number()
    .describe('The difference in CO₂ emissions between the current and new shipment modes in kg.'),
  feasibilityAssessment: z
    .string()
    .describe('An assessment of the feasibility of shifting to the new mode, not including cost or CO2 savings.'),
  costSavingUSD: z.number().describe("A rough estimate of the potential cost savings in USD. Can be negative if the new mode is more expensive."),
  co2SavingKg: z.number().describe("The estimated CO2 savings in kg. Can be negative if the new mode results in higher emissions."),
});
export type SimulateModeShiftingOutput = z.infer<typeof SimulateModeShiftingOutputSchema>;

export async function simulateModeShifting(input: SimulateModeShiftingInput): Promise<SimulateModeShiftingOutput> {
  return simulateModeShiftingFlow(input);
}

const simulateModeShiftingPrompt = ai.definePrompt({
  name: 'simulateModeShiftingPrompt',
  input: {schema: SimulateModeShiftingInputSchema},
  output: {schema: SimulateModeShiftingOutputSchema},
  prompt: `You are an expert in logistics and environmental impact assessment. You will estimate the CO2 emissions for different shipment modes and assess the feasibility of shifting modes.

  1.  **Emissions Calculation**: Calculate the estimated CO2 emissions for the current shipment mode ({{{currentMode}}}) and the proposed new mode ({{{newMode}}}) from origin ({{{origin}}}) to destination ({{{destination}}}) with a weight of {{{weightKg}}} kg.
  2.  **Savings Calculation**: Determine the difference in CO2 emissions and estimate the potential cost savings in USD.
  3.  **Feasibility Assessment**: Provide a brief assessment of the feasibility of shifting to the new mode, considering factors like time, and potential disruptions. **DO NOT include cost or CO2 savings in this text assessment.**
  4.  **Output**: Populate the \`costSavingUSD\` and \`co2SavingKg\` fields with your calculated savings. These can be negative.

  Current Mode: {{{currentMode}}}
  New Mode: {{{newMode}}}
  Origin: {{{origin}}}
  Destination: {{{destination}}}
  Weight (kg): {{{weightKg}}}`,
});

const simulateModeShiftingFlow = ai.defineFlow(
  {
    name: 'simulateModeShiftingFlow',
    inputSchema: SimulateModeShiftingInputSchema,
    outputSchema: SimulateModeShiftingOutputSchema,
  },
  async input => {
    const {output} = await simulateModeShiftingPrompt(input);
    return output!;
  }
);
