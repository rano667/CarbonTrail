"use server"
import { simulateModeShifting, type SimulateModeShiftingInput, type SimulateModeShiftingOutput } from "@/ai/flows/simulate-mode-shifting";
import { consolidateShipments, type ConsolidateShipmentsInput, type ConsolidateShipmentsOutput } from "@/ai/flows/consolidate-shipments";

export async function runModeSimulation(input: SimulateModeShiftingInput): Promise<{ data: SimulateModeShiftingOutput | null, error: string | null }> {
    try {
        const result = await simulateModeShifting(input);
        return { data: result, error: null };
    } catch (e: any) {
        console.error("Simulation failed:", e);
        return { data: null, error: e.message || "An unknown error occurred during the simulation." };
    }
}

export async function runConsolidationSimulation(input: ConsolidateShipmentsInput): Promise<{ data: ConsolidateShipmentsOutput | null, error: string | null }> {
    try {
        const result = await consolidateShipments(input);
        return { data: result, error: null };
    } catch (e: any) {
        console.error("Consolidation simulation failed:", e);
        return { data: null, error: e.message || "An unknown error occurred during the simulation." };
    }
}
