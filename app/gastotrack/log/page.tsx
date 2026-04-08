'use client'

import { useState, useEffect } from 'react'
import { analyzeExpense, ExpenseAnalysisResult } from '@/lib/api/expense'
import { saveExpenseEntry, loadExpenseSettings } from '@/lib/storage'
import { useSpeechRecognition } from '@/lib/hooks/useSpeechRecognition'
import VoiceButton from '@/components/gastotrack/VoiceButton'
import CategoryBadge, { CAT_COLORS } from '@/components/gastotrack/CategoryBadge'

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

  const sym = (currency: string) => ['USD', 'MXN'].includes(currency) ? '$' : currency + ' '

  return (
    <div className="max-w-xl space-y-4">
      <h2 className="text-xl font-bold text-[#2a2f32]">Registrar Gasto</h2>

      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-sm text-green-700 font-medium">
          ✓ Gasto guardado correctamente.
        </div>
      )}

      {/* Input card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#575c60] mb-2 uppercase tracking-wide">
            ¿En qué gastaste?
          </label>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            rows={3}
            placeholder={`Ej: "Gasté $85 en tacos en el mercado"`}
            className="w-full bg-[#F3F7FB] rounded-xl p-3 text-sm text-[#2a2f32] placeholder-[#9ca3af] resize-none focus:outline-none focus:ring-2 focus:ring-[#4555a8]/30 transition-all"
          />
        </div>

        <div className="flex items-center gap-3">
          <VoiceButton listening={listening} supported={supported} onPress={start} />
          {supported && <span className="text-xs text-[#575c60]">o habla directo</span>}
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full text-white text-sm font-semibold py-3 rounded-full transition-opacity disabled:opacity-50"
          style={{ background: 'linear-gradient(135deg, #4555a8, #6b7fd4)' }}
        >
          {loading ? 'Analizando...' : '→ Analizar con IA'}
        </button>
      </div>

      {/* Result card */}
      {result && (
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <CategoryBadge category={result.category} />
            {result.confidence < 0.7 && (
              <span className="text-[10px] text-amber-500 font-medium italic">Baja confianza — revisa</span>
            )}
          </div>

          <div>
            <p className="text-3xl font-bold text-[#4555a8]">
              {sym(result.currency)}{result.amount.toFixed(2)}
            </p>
            <p className="text-sm text-[#575c60] mt-1">{result.description}</p>
            {result.merchant && (
              <p className="text-xs text-[#9ca3af] mt-1">
                <span className="text-[#2a2f32] font-medium">Negocio:</span> {result.merchant}
              </p>
            )}
          </div>

          <button
            onClick={handleSave}
            className="w-full text-white text-sm font-semibold py-3 rounded-full transition-opacity"
            style={{ background: 'linear-gradient(135deg, #059669, #34d399)' }}
          >
            ✓ Guardar este gasto
          </button>
        </div>
      )}

      {/* Examples */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <p className="text-xs font-semibold text-[#575c60] uppercase tracking-wide mb-3">Ejemplos</p>
        <div className="space-y-1">
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setInput(ex)}
              className="block w-full text-left text-xs text-[#9ca3af] italic hover:text-[#4555a8] py-1.5 transition-colors"
            >
              "{ex}"
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
