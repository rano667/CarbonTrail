'use server';

/**
 * @fileOverview Simulates the impact of consolidating two shipments on CO₂ emissions.
 *
 * - consolidateShipments - A function that handles the consolidation simulation process.
 * - ConsolidateShipmentsInput - The input type for the consolidateShipments function.
 * - ConsolidateShipmentsOutput - The return type for the consolidateShipments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ShipmentInputSchema = z.object({
  origin: z.string().describe('The origin location of the shipment.'),
  destination: z.string().describe('The destination location of the shipment.'),
  mode: z.string().describe('The mode of transportation (e.g., Air, Sea, Truck, Rail).'),
  weightKg: z.number().describe('The weight of the shipment in kilograms.'),
});

const ConsolidateShipmentsInputSchema = z.object({
  shipment1: ShipmentInputSchema,
  shipment2: ShipmentInputSchema,
});
export type ConsolidateShipmentsInput = z.infer<typeof ConsolidateShipmentsInputSchema>;

const ConsolidateShipmentsOutputSchema = z.object({
  separateEmissions: z.object({
      shipment1: z.number().describe('Estimated CO2 emissions for shipment 1 in kg.'),
      shipment2: z.number().describe('Estimated CO2 emissions for shipment 2 in kg.'),
      total: z.number().describe('Total estimated CO2 emissions for both separate shipments in kg.'),
  }),
  consolidatedEmissions: z.object({
      total: z.number().describe('Total estimated CO2 emissions for the single consolidated shipment in kg.'),
      mode: z.string().describe('The proposed mode for the consolidated shipment.'),
  }),
  emissionsDifference: z
    .number()
    .describe('The difference in CO₂ emissions between separate and consolidated shipments in kg.'),
  feasibilityAssessment: z
    .string()
    .describe('An assessment of the feasibility of consolidating the shipments, including route, mode suggestions, and other logistical factors. It should not include cost or emissions savings as those are in dedicated fields.'),
  costSavingUSD: z.number().describe("A rough estimate of the potential cost savings in USD. Can be negative if consolidation is more expensive."),
  co2SavingKg: z.number().describe("The estimated CO2 savings in kg. Can be negative if consolidation results in higher emissions."),
});
export type ConsolidateShipmentsOutput = z.infer<typeof ConsolidateShipmentsOutputSchema>;

export async function consolidateShipments(input: ConsolidateShipmentsInput): Promise<ConsolidateShipmentsOutput> {
  return consolidateShipmentsFlow(input);
}

const consolidateShipmentsPrompt = ai.definePrompt({
  name: 'consolidateShipmentsPrompt',
  input: {schema: ConsolidateShipmentsInputSchema},
  output: {schema: ConsolidateShipmentsOutputSchema},
  prompt: `You are an expert in logistics and supply chain optimization. Your task is to analyze the potential for consolidating two separate shipments into a single one to reduce CO2 emissions and costs.

You will be given details for two shipments.
Shipment 1:
- Origin: {{{shipment1.origin}}}
- Destination: {{{shipment1.destination}}}
- Weight: {{{shipment1.weightKg}}} kg
- Mode: {{{shipment1.mode}}}

Shipment 2:
- Origin: {{{shipment2.origin}}}
- Destination: {{{shipment2.destination}}}
- Weight: {{{shipment2.weightKg}}} kg
- Mode: {{{shipment2.mode}}}

Your analysis must include:
1.  **Emissions Calculation**: Estimate the CO2 emissions for each of the two shipments if they were sent separately. Then, calculate the total emissions for the separate shipments.
2.  **Consolidation Proposal**: Propose a consolidated shipment plan. This should include a suggested new route (origin and destination) and the most efficient transportation mode (e.g., Truck, Rail, Sea). The total weight will be the sum of the two shipments.
3.  **Consolidated Emissions**: Estimate the CO2 emissions for the proposed single consolidated shipment.
4.  **Emissions Savings**: Calculate the difference in CO2 emissions between the total of the separate shipments and the consolidated shipment.
5.  **Feasibility Assessment**: Provide a brief assessment of the feasibility of this consolidation. Consider factors like proximity of origins and destinations, potential time delays, and logistical complexity. **DO NOT include cost or CO2 savings in this text assessment.**
6.  **Cost and CO2 Savings**: Provide a rough estimate of the potential cost savings in USD in the \`costSavingUSD\` field and the CO2 savings in the \`co2SavingKg\` field. These values can be negative if consolidation is more expensive or produces more emissions.`,
});

const consolidateShipmentsFlow = ai.defineFlow(
  {
    name: 'consolidateShipmentsFlow',
    inputSchema: ConsolidateShipmentsInputSchema,
    outputSchema: ConsolidateShipmentsOutputSchema,
  },
  async input => {
    const {output} = await consolidateShipmentsPrompt(input);
    return output!;
  }
);
