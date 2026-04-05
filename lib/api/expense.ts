import { ExpenseCategory } from '@/lib/storage'

export interface ExpenseAnalysisResult {
  amount: number; currency: string; category: ExpenseCategory;
  description: string; merchant: string | null; confidence: number;
}

export async function analyzeExpense(input: string): Promise<ExpenseAnalysisResult> {
  const res = await fetch('/api/analyze-expense', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`)
  return data
}
