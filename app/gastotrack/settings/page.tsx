'use client'

import { useState, useEffect } from 'react'
import { loadExpenseSettings, saveExpenseSettings, clearTodayExpenses, clearAllExpenses } from '@/lib/storage'

export default function ExpenseSettings() {
  const [settings, setSettings] = useState({ monthlyBudget: 0, currency: 'USD' })
  const [saved, setSaved] = useState(false)

  useEffect(() => { setSettings(loadExpenseSettings()) }, [])

  const handleSave = () => {
    saveExpenseSettings(settings); setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-xl space-y-4">
      <h2 className="text-xl font-bold text-[#2a2f32]">Ajustes</h2>

      {/* Preferences */}
      <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-semibold text-[#2a2f32]">Preferencias</h3>

        <div>
          <label className="block text-xs font-semibold text-[#575c60] uppercase tracking-wide mb-2">
            Presupuesto mensual
          </label>
          <input
            type="number"
            value={settings.monthlyBudget}
            onChange={e => setSettings(s => ({ ...s, monthlyBudget: parseFloat(e.target.value) || 0 }))}
            className="w-full bg-[#F3F7FB] rounded-xl px-4 py-3 text-sm text-[#2a2f32] focus:outline-none focus:ring-2 focus:ring-[#4555a8]/30 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#575c60] uppercase tracking-wide mb-2">
            Moneda
          </label>
          <div className="flex gap-2">
            {['USD', 'MXN', 'EUR'].map(c => (
              <button
                key={c}
                onClick={() => setSettings(s => ({ ...s, currency: c }))}
                className="text-sm font-medium px-5 py-2 rounded-full transition-all"
                style={settings.currency === c
                  ? { background: 'linear-gradient(135deg, #4555a8, #6b7fd4)', color: '#fff' }
                  : { background: '#F3F7FB', color: '#575c60' }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full text-white text-sm font-semibold py-3 rounded-full transition-opacity"
          style={{ background: 'linear-gradient(135deg, #4555a8, #6b7fd4)' }}
        >
          {saved ? '✓ Guardado' : 'Guardar cambios'}
        </button>
      </div>

      {/* AI info */}
      <div className="bg-white rounded-2xl p-5 shadow-sm space-y-2">
        <h3 className="text-sm font-semibold text-[#2a2f32]">IA — Groq</h3>
        <p className="text-xs text-[#575c60] leading-relaxed">
          El análisis usa Groq con <span className="font-medium text-[#2a2f32]">llama-3.3-70b-versatile</span>. Gratis para uso personal (14,400 req/día).
        </p>
        <p className="text-xs text-[#575c60] leading-relaxed">
          Tus gastos solo se guardan en este navegador. Solo el texto del input se envía a Groq.
        </p>
      </div>

      {/* Danger zone */}
      <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3 border border-red-100">
        <h3 className="text-sm font-semibold text-red-500">Zona de peligro</h3>
        <button
          onClick={() => { if (confirm('¿Borrar gastos de hoy?')) { clearTodayExpenses(); alert('Gastos de hoy eliminados.') } }}
          className="w-full border border-red-200 text-red-500 text-xs font-medium py-2.5 rounded-full hover:bg-red-50 transition-colors"
        >
          Borrar gastos de hoy
        </button>
        <button
          onClick={() => { if (confirm('¿Borrar TODOS los gastos? No se puede deshacer.')) { clearAllExpenses(); alert('Todo eliminado.') } }}
          className="w-full bg-red-500 text-white text-xs font-medium py-2.5 rounded-full hover:opacity-80 transition-opacity"
        >
          Borrar todos los gastos
        </button>
      </div>
    </div>
  )
}
