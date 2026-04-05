'use client'

import { useState, useEffect } from 'react'
import { loadExpenseSettings, saveExpenseSettings, clearTodayExpenses, clearAllExpenses, DEFAULT_EXPENSE_SETTINGS } from '@/lib/storage'

export default function ExpenseSettings() {
  const [settings, setSettings] = useState(DEFAULT_EXPENSE_SETTINGS)
  const [saved, setSaved] = useState(false)

  useEffect(() => { setSettings(loadExpenseSettings()) }, [])

  const handleSave = () => {
    saveExpenseSettings(settings); setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-xl space-y-4">
      <h2 className="font-serif font-semibold text-2xl text-[#1a1510] tracking-tight mb-5">Ajustes</h2>

      {/* Prefs */}
      <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-5">
        <h3 className="font-serif font-semibold text-lg text-[#1a1510] mb-4">Preferencias</h3>
        <label className="block font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-1">Presupuesto mensual</label>
        <input
          type="number"
          value={settings.monthlyBudget}
          onChange={e => setSettings(s => ({ ...s, monthlyBudget: parseFloat(e.target.value) || 0 }))}
          className="w-full bg-[#f5f0e8] border border-[#c8c0b0] rounded p-2.5 font-mono text-sm text-[#1a1510] mb-4 focus:outline-none focus:border-[#8b4513]"
        />
        <label className="block font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-2">Moneda</label>
        <div className="flex gap-2 mb-5">
          {['USD','MXN','EUR'].map(c => (
            <button
              key={c}
              onClick={() => setSettings(s => ({ ...s, currency: c }))}
              className={`font-mono text-xs uppercase tracking-widest px-4 py-2 rounded border transition-colors ${settings.currency === c ? 'bg-[#1a1510] border-[#1a1510] text-[#f5f0e8]' : 'bg-[#f5f0e8] border-[#c8c0b0] text-[#7a7060] hover:border-[#1a1510]'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <button onClick={handleSave} className="w-full bg-[#1a1510] text-[#f5f0e8] font-mono text-sm uppercase tracking-widest py-3 rounded hover:opacity-80 transition-opacity">
          {saved ? '✓ Guardado' : 'Guardar'}
        </button>
      </div>

      {/* Groq info */}
      <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-5">
        <h3 className="font-serif font-semibold text-lg text-[#1a1510] mb-3">IA — Groq</h3>
        <p className="font-mono text-xs text-[#7a7060] leading-relaxed mb-2">
          El análisis usa Groq con <span className="font-medium text-[#1a1510]">llama-3.3-70b-versatile</span>. Gratis para uso personal (14,400 req/día).
        </p>
        <p className="font-mono text-xs text-[#7a7060] leading-relaxed">
          Tus gastos solo se guardan en este navegador. Solo el texto del input se envía a Groq.
        </p>
      </div>

      {/* Danger */}
      <div className="bg-[#ede8de] border border-[#c0392b] rounded p-5">
        <h3 className="font-serif font-semibold text-lg text-[#c0392b] mb-4">Zona de peligro</h3>
        <button onClick={() => { if (confirm('¿Borrar gastos de hoy?')) { clearTodayExpenses(); alert('Gastos de hoy eliminados.') } }}
          className="w-full border border-[#c0392b] text-[#c0392b] font-mono text-xs uppercase tracking-widest py-2.5 rounded hover:bg-[#c0392b] hover:text-white transition-colors mb-3">
          Borrar gastos de hoy
        </button>
        <button onClick={() => { if (confirm('¿Borrar TODOS los gastos? No se puede deshacer.')) { clearAllExpenses(); alert('Todo eliminado.') } }}
          className="w-full bg-[#c0392b] text-white font-mono text-xs uppercase tracking-widest py-2.5 rounded hover:opacity-80 transition-opacity">
          Borrar todos los gastos
        </button>
      </div>
    </div>
  )
}
