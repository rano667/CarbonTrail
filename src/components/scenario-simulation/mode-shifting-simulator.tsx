"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowDown, Loader2, Sparkles, ArrowUp, Minus } from "lucide-react"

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
import { runModeSimulation } from "@/app/(app)/scenario-simulation/actions"
import type { SimulateModeShiftingOutput } from "@/ai/flows/simulate-mode-shifting"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"

const formSchema = z.object({
  origin: z.string().min(2, { message: "Origin must be at least 2 characters." }),
  destination: z.string().min(2, { message: "Destination must be at least 2 characters." }),
  weightKg: z.coerce.number().positive({ message: "Weight must be a positive number." }),
  currentMode: z.enum(["Air", "Sea", "Truck", "Rail"]),
  newMode: z.enum(["Air", "Sea", "Truck", "Rail"]),
}).refine(data => data.currentMode !== data.newMode, {
    message: "New mode must be different from the current mode.",
    path: ["newMode"],
});

type FormValues = z.infer<typeof formSchema>

export function ModeShiftingSimulator() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [result, setResult] = useState<SimulateModeShiftingOutput | null>(null)

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            origin: "Shanghai, CN",
            destination: "New York, US",
            weightKg: 2000,
            currentMode: "Air",
            newMode: "Sea",
        },
    })

    async function onSubmit(values: FormValues) {
        setIsLoading(true)
        setError(null)
        setResult(null)

        const response = await runModeSimulation(values)

        if (response.error) {
            setError(response.error)
        } else {
            setResult(response.data)
        }
        setIsLoading(false)
    }
    
    const co2SavingKg = result ? result.co2SavingKg : 0;
    const isReduction = co2SavingKg >= 0;

    const formatNumber = (num: number) => {
        if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
        return `$${num.toFixed(0)}`;
    };

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Mode Shifting</CardTitle>
                    <CardDescription>Enter the details of a shipment to simulate a mode change.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField name="origin" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Origin</FormLabel><FormControl><Input placeholder="e.g., Shanghai, CN" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField name="destination" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Destination</FormLabel><FormControl><Input placeholder="e.g., New York, US" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                            </div>
                            <FormField name="weightKg" control={form.control} render={({ field }) => (
                                <FormItem><FormLabel>Weight (kg)</FormLabel><FormControl><Input type="number" placeholder="e.g., 2000" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField name="currentMode" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>Current Mode</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Air">Air</SelectItem><SelectItem value="Sea">Sea</SelectItem><SelectItem value="Truck">Truck</SelectItem><SelectItem value="Rail">Rail</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                                )} />
                                <FormField name="newMode" control={form.control} render={({ field }) => (
                                    <FormItem><FormLabel>New Mode</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Air">Air</SelectItem><SelectItem value="Sea">Sea</SelectItem><SelectItem value="Truck">Truck</SelectItem><SelectItem value="Rail">Rail</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                                )} />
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
                        <CardDescription>Estimated impact of the proposed mode change.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {isLoading && <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                        {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
                        
                        {!isLoading && !error && !result && <div className="text-center text-muted-foreground p-8">Run a simulation to see the results.</div>}

                        {result && (
                            <div className="space-y-4">
                               <div className="grid grid-cols-2 gap-4 text-center">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Current ({form.getValues("currentMode")})</p>
                                        <p className="text-2xl font-bold">{result.currentEmissions.toLocaleString()} kg</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">New ({form.getValues("newMode")})</p>
                                        <p className="text-2xl font-bold">{result.newEmissions.toLocaleString()} kg</p>
                                    </div>
                               </div>
                                
                                <Card className={cn(
                                    "p-4",
                                    isReduction ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'
                                )}>
                                    <div className="flex items-center justify-center gap-4">
                                        <div className={cn(
                                            "flex h-12 w-12 items-center justify-center rounded-full",
                                            isReduction ? 'bg-green-200' : 'bg-red-200'
                                        )}>
                                            {co2SavingKg !== 0 ? (
                                                isReduction ? <ArrowDown className="h-6 w-6 text-green-700" /> : <ArrowUp className="h-6 w-6 text-red-700" />
                                            ) : (
                                                <Minus className="h-6 w-6 text-gray-700" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Potential Savings</p>
                                             <p className={cn(
                                                "text-xl font-bold",
                                                isReduction ? 'text-green-800' : 'text-red-800'
                                            )}>
                                                {formatNumber(result.costSavingUSD)} + {result.co2SavingKg.toLocaleString()} kg CO₂e
                                            </p>
                                        </div>
                                    </div>
                                </Card>


                                <Alert>
                                    <Sparkles className="h-4 w-4" />
                                    <AlertTitle>Feasibility Assessment</AlertTitle>
                                    <AlertDescription>{result.feasibilityAssessment}</AlertDescription>
                                </Alert>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
