"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowDown, Loader2, Sparkles, Plus, ArrowUp, Minus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { runConsolidationSimulation } from "@/app/(app)/scenario-simulation/actions"
import type { ConsolidateShipmentsOutput } from "@/ai/flows/consolidate-shipments"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Separator } from "../ui/separator"
import { cn } from "@/lib/utils"

const shipmentSchema = z.object({
    origin: z.string().min(2, { message: "Origin must be at least 2 characters." }),
    destination: z.string().min(2, { message: "Destination must be at least 2 characters." }),
    weightKg: z.coerce.number().positive({ message: "Weight must be a positive number." }),
    mode: z.enum(["Air", "Sea", "Truck", "Rail"]),
});

const formSchema = z.object({
  shipment1: shipmentSchema,
  shipment2: shipmentSchema,
});

type FormValues = z.infer<typeof formSchema>

export function ConsolidationSimulator() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [result, setResult] = useState<ConsolidateShipmentsOutput | null>(null)

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            shipment1: {
                origin: "Shanghai, CN",
                destination: "Los Angeles, US",
                weightKg: 1200,
                mode: "Air",
            },
            shipment2: {
                origin: "Ningbo, CN",
                destination: "Long Beach, US",
                weightKg: 800,
                mode: "Air",
            }
        },
    })

    async function onSubmit(values: FormValues) {
        setIsLoading(true)
        setError(null)
        setResult(null)

        const response = await runConsolidationSimulation(values)

        if (response.error) {
            setError(response.error)
        } else {
            setResult(response.data)
        }
        setIsLoading(false)
    }
    
    const emissionDifference = result ? result.emissionsDifference : 0;
    const isReduction = emissionDifference <= 0;

    const formatNumber = (num: number) => {
        if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
        return `$${num.toFixed(0)}`;
    };

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Shipment Consolidation</CardTitle>
                    <CardDescription>Enter details for two shipments to see the impact of consolidating them.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            
                            <div className="space-y-4 rounded-md border p-4">
                               <p className="font-medium text-sm">Shipment 1</p>
                                <FormField name="shipment1.origin" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Origin</FormLabel><FormControl><Input placeholder="e.g., Shanghai, CN" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField name="shipment1.destination" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Destination</FormLabel><FormControl><Input placeholder="e.g., Los Angeles, US" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                               <div className="grid grid-cols-2 gap-4">
                                <FormField name="shipment1.weightKg" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Weight (kg)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField name="shipment1.mode" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Mode</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Air">Air</SelectItem><SelectItem value="Sea">Sea</SelectItem><SelectItem value="Truck">Truck</SelectItem><SelectItem value="Rail">Rail</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                                )} />
                               </div>
                            </div>

                            <div className="space-y-4 rounded-md border p-4">
                                <p className="font-medium text-sm">Shipment 2</p>
                                <FormField name="shipment2.origin" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Origin</FormLabel><FormControl><Input placeholder="e.g., Ningbo, CN" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField name="shipment2.destination" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Destination</FormLabel><FormControl><Input placeholder="e.g., Long Beach, US" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <div className="grid grid-cols-2 gap-4">
                                <FormField name="shipment2.weightKg" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Weight (kg)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField name="shipment2.mode" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Mode</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Air">Air</SelectItem><SelectItem value="Sea">Sea</SelectItem><SelectItem value="Truck">Truck</SelectItem><SelectItem value="Rail">Rail</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                                )} />
                                </div>
                            </div>
                            
                            <Button type="submit" disabled={isLoading} className="w-full">
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                                Run Simulation
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Simulation Result</CardTitle>
                        <CardDescription>Estimated impact of the proposed consolidation.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {isLoading && <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                        {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
                        
                        {!isLoading && !error && !result && <div className="text-center text-muted-foreground p-8">Run a simulation to see the results.</div>}

                        {result && (
                            <div className="space-y-4">
                               <div className="grid grid-cols-2 gap-4 text-center">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Separate Shipments</p>
                                        <p className="text-2xl font-bold">{result.separateEmissions.total.toLocaleString()} kg</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Consolidated</p>
                                        <p className="text-2xl font-bold">{result.consolidatedEmissions.total.toLocaleString()} kg</p>
                                         <p className="text-xs text-muted-foreground">(via {result.consolidatedEmissions.mode})</p>
                                    </div>
                               </div>

                                <Card className='p-4 bg-green-100 dark:bg-green-900/20'>
                                    <div className="flex items-center justify-center gap-4">
                                        <div className='flex h-12 w-12 items-center justify-center rounded-full bg-green-200'>
                                           <ArrowDown className="h-6 w-6 text-green-700" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Potential Savings</p>
                                            <p className='text-xl font-bold text-green-800'>
                                                {formatNumber(result.costSavingUSD)} + {result.co2SavingKg.toLocaleString()} kg CO₂e
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                                 <Alert>
                                    <Sparkles className="h-4 w-4" />
                                    <AlertTitle>Feasibility Assessment</AlertTitle>
                                    <AlertDescription>
                                        {result.feasibilityAssessment}
                                    </AlertDescription>
                                </Alert>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
