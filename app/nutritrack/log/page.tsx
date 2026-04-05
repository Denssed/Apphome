'use client'

import { useState, useEffect } from 'react'
import { analyzeMeal, MealAnalysisResult } from '@/lib/api/meal'
import { saveMealEntry, loadProducts, Product } from '@/lib/storage'

export default function LogMeal() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<MealAnalysisResult | null>(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => { setProducts(loadProducts()) }, [])

  const handleAnalyze = async () => {
    const trimmed = input.trim()
    if (!trimmed) { setError('Escribe qué comiste antes de analizar.'); return }
    setLoading(true); setResult(null); setError('')
    try {
      setResult(await analyzeMeal(trimmed, products))
    } catch (e: any) {
      setError(e.message ?? 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = () => {
    if (!result) return
    saveMealEntry({
      id: Date.now(), mealName: result.mealName, foods: result.foods,
      totals: result.totals, micros: result.micros,
      estimatedCost: result.estimatedCost, costBreakdown: result.costBreakdown,
      notes: result.notes, _raw: input, _time: new Date().toISOString(),
    })
    setInput(''); setResult(null); setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="max-w-xl">
      <h2 className="font-serif font-semibold text-2xl text-[#1a1510] tracking-tight mb-5">Registrar Comida</h2>

      {saved && (
        <div className="bg-[#e8f0e6] border border-[#2d5a27] rounded p-3 mb-4 font-mono text-sm text-[#2d5a27]">
          ✓ Comida guardada correctamente.
        </div>
      )}

      <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-5 mb-4">
        <label className="block font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-2">¿Qué comiste? — con gramos</label>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          rows={5}
          placeholder="200g arroz blanco cocido, 150g pechuga de pollo a la plancha, 2 huevos enteros..."
          className="w-full bg-[#f5f0e8] border border-[#c8c0b0] rounded p-3 font-mono text-sm text-[#1a1510] placeholder-[#7a7060] resize-none focus:outline-none focus:border-[#2d5a27]"
        />
        <p className="font-mono text-[10px] text-[#7a7060] mt-2 mb-4">Sé específico con los gramos para mayor precisión.</p>
        {error && <p className="font-mono text-xs text-[#c0392b] mb-3">{error}</p>}
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-[#1a1510] text-[#f5f0e8] font-mono text-sm uppercase tracking-widest py-3 rounded hover:opacity-80 disabled:opacity-50 transition-opacity"
        >
          {loading ? 'Analizando nutrientes...' : '→ Analizar con IA'}
        </button>
      </div>

      {result && (
        <div className="bg-[#ede8de] border-2 border-[#1a1510] border-l-4 rounded p-5 mb-4" style={{ borderLeftColor: '#2d5a27' }}>
          <h3 className="font-serif font-semibold text-xl text-[#1a1510] tracking-tight mb-1">{result.mealName}</h3>
          <p className="font-mono text-sm text-[#7a7060] mb-3">
            <span className="font-serif font-black text-5xl text-[#2d5a27] tracking-tighter leading-none">{result.totals.calories}</span> kcal
          </p>
          {result.estimatedCost != null && (
            <p className="font-mono text-xs text-[#8b4513] font-medium mb-3">Costo estimado: ${result.estimatedCost.toFixed(2)}</p>
          )}

          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { label: 'Proteína', val: result.totals.protein, color: '#2c4a8c' },
              { label: 'Carbos', val: result.totals.carbs, color: '#6b4a00' },
              { label: 'Grasa', val: result.totals.fat, color: '#7a1f3d' },
              { label: 'Fibra', val: result.totals.fiber, color: '#2d6b5a' },
            ].map(m => (
              <div key={m.label} className="text-center">
                <p className="font-serif font-semibold text-lg leading-none" style={{ color: m.color }}>{m.val}g</p>
                <p className="font-mono text-[9px] text-[#7a7060] uppercase mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>

          {result.foods.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {result.foods.map((f, i) => (
                <span key={i} className="bg-[#e3ddd1] border border-[#c8c0b0] rounded px-2 py-0.5 font-mono text-[10px] text-[#1a1510]">{f}</span>
              ))}
            </div>
          )}

          {result.notes && <p className="font-mono text-xs text-[#7a7060] italic mb-3">{result.notes}</p>}

          {result.micros && Object.keys(result.micros).length > 0 && (
            <div className="mb-4">
              <p className="font-mono text-[9px] text-[#7a7060] uppercase tracking-widest mb-2">Micronutrientes</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                {Object.entries(result.micros).map(([k, v]) => (
                  <div key={k} className="flex justify-between py-0.5 border-b border-[#c8c0b0]">
                    <span className="font-mono text-[10px] text-[#7a7060]">{k}</span>
                    <span className="font-mono text-[10px] text-[#1a1510] font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button onClick={handleSave} className="w-full bg-[#2d5a27] text-white font-mono text-sm uppercase tracking-widest py-3 rounded hover:opacity-80 transition-opacity">
            ✓ Guardar esta comida
          </button>
        </div>
      )}

      {products.length > 0 && (
        <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-4">
          <p className="font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-3">Inventario disponible</p>
          <div className="space-y-2">
            {products.slice(0, 6).map(p => (
              <div key={p.id} className="flex justify-between items-center py-1.5 border-b border-[#c8c0b0]">
                <span className="font-mono text-xs font-medium text-[#1a1510]">{p.name}</span>
                <span className="font-mono text-[10px] text-[#7a7060]">{p.qty}{p.unit} · ${p.pricePerUnit.toFixed(3)}/{p.unit}</span>
              </div>
            ))}
            {products.length > 6 && <p className="font-mono text-[10px] text-[#7a7060] italic">+{products.length - 6} más</p>}
          </div>
        </div>
      )}
    </div>
  )
}
