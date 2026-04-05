import { Product } from '@/lib/storage'

export interface MealAnalysisResult {
  mealName: string; foods: string[];
  totals: { calories: number; protein: number; carbs: number; fat: number; fiber: number };
  micros?: Record<string, string>; estimatedCost: number | null;
  costBreakdown?: string | null; notes?: string;
}

export async function analyzeMeal(input: string, products: Product[]): Promise<MealAnalysisResult> {
  const res = await fetch('/api/analyze-meal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input, products }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`)
  return data
}
