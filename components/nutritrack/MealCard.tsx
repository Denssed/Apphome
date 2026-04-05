'use client'

import { useState } from 'react'
import { Meal } from '@/lib/storage'

export default function MealCard({ meal, onDelete }: { meal: Meal; onDelete: (id: number) => void }) {
  const [open, setOpen] = useState(false)
  const time = new Date(meal._time).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-4 mb-2">
      <button className="w-full text-left" onClick={() => setOpen(v => !v)}>
        <div className="flex justify-between items-start">
          <div className="flex-1 mr-3">
            <p className="font-mono font-medium text-sm text-[#1a1510] mb-1">{meal.mealName}</p>
            <span className="font-mono text-[10px] text-[#7a7060]">{time}</span>
          </div>
          <div className="text-right">
            <p className="font-serif font-black text-xl text-[#2d5a27] tracking-tight leading-none">
              {meal.totals.calories}
            </p>
            <p className="font-mono text-[10px] text-[#7a7060]">kcal</p>
            {meal.estimatedCost != null && (
              <p className="font-mono text-[10px] text-[#8b4513] mt-0.5">${meal.estimatedCost.toFixed(2)}</p>
            )}
          </div>
        </div>
      </button>

      {open && (
        <div className="mt-3 pt-3 border-t border-[#c8c0b0]">
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: 'Proteína', val: meal.totals.protein, color: '#2c4a8c' },
              { label: 'Carbos', val: meal.totals.carbs, color: '#6b4a00' },
              { label: 'Grasa', val: meal.totals.fat, color: '#7a1f3d' },
              { label: 'Fibra', val: meal.totals.fiber, color: '#2d6b5a' },
            ].map(m => (
              <div key={m.label} className="text-center">
                <p className="font-serif font-semibold text-base" style={{ color: m.color }}>{m.val}g</p>
                <p className="font-mono text-[9px] text-[#7a7060] uppercase">{m.label}</p>
              </div>
            ))}
          </div>

          {meal.foods.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {meal.foods.map((f, i) => (
                <span key={i} className="bg-[#e3ddd1] border border-[#c8c0b0] rounded px-2 py-0.5 font-mono text-[10px] text-[#1a1510]">{f}</span>
              ))}
            </div>
          )}

          {meal.notes && <p className="font-mono text-xs text-[#7a7060] italic mb-3">{meal.notes}</p>}

          {meal.micros && Object.keys(meal.micros).length > 0 && (
            <div className="mb-3">
              <p className="font-mono text-[9px] text-[#7a7060] uppercase tracking-widest mb-1">Micronutrientes</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                {Object.entries(meal.micros).map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="font-mono text-[10px] text-[#7a7060]">{k}</span>
                    <span className="font-mono text-[10px] text-[#1a1510] font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => onDelete(meal.id)}
            className="text-xs font-mono uppercase tracking-wider text-[#c0392b] border border-[#c0392b] rounded px-2 py-1 hover:bg-[#c0392b] hover:text-white transition-colors"
          >
            × Eliminar
          </button>
        </div>
      )}
    </div>
  )
}
