'use client'

import { useState, useEffect } from 'react'
import { analyzeExpense, ExpenseAnalysisResult } from '@/lib/api/expense'
import { saveExpenseEntry, loadExpenseSettings, DEFAULT_EXPENSE_SETTINGS } from '@/lib/storage'
import { useSpeechRecognition } from '@/lib/hooks/useSpeechRecognition'
import VoiceButton from '@/components/gastotrack/VoiceButton'
import CategoryBadge from '@/components/gastotrack/CategoryBadge'

const EXAMPLES = [
  'Gasté 15 dólares en el supermercado',
  'Uber de 8 dólares al trabajo',
  'Pagué Netflix 18 dólares',
  'Almuerzo en el restaurante 22 dólares',
]

export default function LogExpense() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ExpenseAnalysisResult | null>(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const { transcript, listening, supported, start, reset } = useSpeechRecognition()

  useEffect(() => {
    if (transcript) { setInput(transcript); reset() }
  }, [transcript, reset])

  const handleAnalyze = async () => {
    const trimmed = input.trim()
    if (!trimmed) { setError('Escribe o dicta un gasto.'); return }
    setLoading(true); setResult(null); setError('')
    try {
      setResult(await analyzeExpense(trimmed))
    } catch (e: any) {
      setError(e.message ?? 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = () => {
    if (!result) return
    const cfg = loadExpenseSettings()
    saveExpenseEntry({
      id: Date.now(), amount: result.amount,
      currency: result.currency || cfg.currency,
      category: result.category, description: result.description,
      merchant: result.merchant ?? undefined, rawInput: input,
      _time: new Date().toISOString(),
    })
    setInput(''); setResult(null); setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const sym = (currency: string) => ['USD','MXN'].includes(currency) ? '$' : currency + ' '

  return (
    <div className="max-w-xl">
      <h2 className="font-serif font-semibold text-2xl text-[#1a1510] tracking-tight mb-5">Registrar Gasto</h2>

      {saved && (
        <div className="bg-[#e8f0e6] border border-[#2d5a27] rounded p-3 mb-4 font-mono text-sm text-[#2d5a27]">
          ✓ Gasto guardado correctamente.
        </div>
      )}

      <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-5 mb-4">
        <label className="block font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-2">¿En qué gastaste?</label>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          rows={4}
          placeholder={`Ej: "Gasté $85 en tacos en el mercado"`}
          className="w-full bg-[#f5f0e8] border border-[#c8c0b0] rounded p-3 font-mono text-sm text-[#1a1510] placeholder-[#7a7060] resize-none focus:outline-none focus:border-[#8b4513]"
        />

        <div className="flex items-center gap-3 mt-3 mb-4">
          <VoiceButton listening={listening} supported={supported} onPress={start} />
          {supported && <span className="font-mono text-xs text-[#7a7060]">o habla directo</span>}
        </div>

        {error && <p className="font-mono text-xs text-[#c0392b] mb-3">{error}</p>}

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-[#1a1510] text-[#f5f0e8] font-mono text-sm uppercase tracking-widest py-3 rounded hover:opacity-80 disabled:opacity-50 transition-opacity"
        >
          {loading ? 'Analizando...' : '→ Analizar con IA'}
        </button>
      </div>

      {result && (
        <div className="bg-[#ede8de] border-2 border-[#1a1510] border-l-4 rounded p-5 mb-4" style={{ borderLeftColor: '#8b4513' }}>
          <div className="flex items-center gap-3 mb-3">
            <CategoryBadge category={result.category} />
            {result.confidence < 0.7 && (
              <span className="font-mono text-[10px] text-[#c0392b] italic">Baja confianza — revisa</span>
            )}
          </div>
          <p className="font-mono text-sm text-[#7a7060] mb-1">
            <span className="font-serif font-black text-5xl text-[#8b4513] tracking-tighter leading-none">
              {sym(result.currency)}{result.amount.toFixed(2)}
            </span>
          </p>
          <p className="font-mono text-sm text-[#1a1510] mb-3 mt-1">{result.description}</p>
          {result.merchant && (
            <p className="font-mono text-xs text-[#7a7060] mb-4">
              <span className="text-[#1a1510] font-medium">Negocio:</span> {result.merchant}
            </p>
          )}
          <button
            onClick={handleSave}
            className="w-full bg-[#8b4513] text-white font-mono text-sm uppercase tracking-widest py-3 rounded hover:opacity-80 transition-opacity"
          >
            ✓ Guardar este gasto
          </button>
        </div>
      )}

      <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-4">
        <p className="font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-3">Ejemplos</p>
        <div className="space-y-1">
          {EXAMPLES.map((ex, i) => (
            <button key={i} onClick={() => setInput(ex)} className="block w-full text-left font-mono text-xs text-[#7a7060] italic hover:text-[#1a1510] py-1 transition-colors">
              "{ex}"
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
