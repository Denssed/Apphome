'use client'

import { useState, useEffect, useCallback } from 'react'
import { loadAllMeals, loadSettings, loadProducts, deleteMealEntry, Settings, DEFAULT_SETTINGS, Meal, todayKey } from '@/lib/storage'
import MealCard from '@/components/nutritrack/MealCard'

export default function NutriOverview() {
  const [meals, setMeals] = useState<Meal[]>([])
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 })
  const [todayCost, setTodayCost] = useState(0)

  const load = useCallback(() => {
    const all = loadAllMeals()
    const cfg = loadSettings()
    setSettings(cfg)
    const today = all[todayKey()] ?? []
    setMeals([...today].reverse())
    setTotals(today.reduce((acc, m) => ({
      calories: acc.calories + m.totals.calories,
      protein: acc.protein + m.totals.protein,
      carbs: acc.carbs + m.totals.carbs,
      fat: acc.fat + m.totals.fat,
      fiber: acc.fiber + m.totals.fiber,
    }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }))
    setTodayCost(today.reduce((s, m) => s + (m.estimatedCost ?? 0), 0))
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = (id: number) => {
    if (!confirm('¿Eliminar esta comida?')) return
    deleteMealEntry(id); load()
  }

  const kcalPct = Math.min((totals.calories / settings.kcalGoal) * 100, 100)
  const greeting = settings.name ? `Hola, ${settings.name}` : 'Resumen de hoy'

  return (
    <div>
      {/* Greeting */}
      <p className="font-serif font-light text-2xl text-[#1a1510] tracking-tight mb-4">{greeting}</p>

      {/* Summary row */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {/* Calories */}
        <div className="bg-[#ede8de] border-2 border-[#1a1510] rounded p-4">
          <p className="font-mono text-[9px] text-[#7a7060] uppercase tracking-widest mb-1">Calorías</p>
          <p className="font-serif font-black text-3xl text-[#2d5a27] tracking-tighter leading-none mb-1">{totals.calories}</p>
          <p className="font-mono text-[10px] text-[#7a7060]">/ {settings.kcalGoal} kcal</p>
          <div className="h-1 bg-[#e3ddd1] rounded overflow-hidden mt-2">
            <div className="h-full bg-[#2d5a27] rounded" style={{ width: `${kcalPct}%` }} />
          </div>
        </div>
        {/* Cost */}
        <div className="bg-[#f5ede6] border border-[#8b4513] rounded p-4">
          <p className="font-mono text-[9px] text-[#c4692a] uppercase tracking-widest mb-1">Costo hoy</p>
          <p className="font-serif font-black text-3xl text-[#8b4513] tracking-tighter leading-none">${todayCost.toFixed(2)}</p>
        </div>
      </div>

      {/* Macros */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {[
          { label: 'Proteína', val: totals.protein, color: '#2c4a8c' },
          { label: 'Carbos', val: totals.carbs, color: '#6b4a00' },
          { label: 'Grasa', val: totals.fat, color: '#7a1f3d' },
          { label: 'Fibra', val: totals.fiber, color: '#2d6b5a' },
        ].map(m => (
          <div key={m.label} className="bg-[#ede8de] border border-[#c8c0b0] rounded p-3 text-center">
            <p className="font-serif font-semibold text-lg leading-none mb-0.5" style={{ color: m.color }}>{m.val}g</p>
            <p className="font-mono text-[9px] text-[#7a7060] uppercase">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Meals */}
      <p className="font-serif font-semibold text-lg text-[#1a1510] tracking-tight mb-3">Comidas de hoy</p>
      {meals.length === 0
        ? <p className="font-mono text-sm text-[#7a7060] italic">Sin comidas registradas hoy.</p>
        : meals.map(m => <MealCard key={m.id} meal={m} onDelete={handleDelete} />)
      }
    </div>
  )
}
