'use client'

import { useState, useEffect } from 'react'
import { loadSettings, saveSettings, clearTodayMeals, clearAllMeals, clearAllData, DEFAULT_SETTINGS } from '@/lib/storage'

export default function NutriSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [saved, setSaved] = useState(false)

  useEffect(() => { setSettings(loadSettings()) }, [])

  const handleSave = () => {
    saveSettings(settings); setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-xl space-y-4">
      <h2 className="font-serif font-semibold text-2xl text-[#1a1510] tracking-tight mb-5">Ajustes</h2>

      <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-5">
        <h3 className="font-serif font-semibold text-lg text-[#1a1510] mb-4">Preferencias</h3>
        <label className="block font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-1">Meta de calorías diaria</label>
        <input type="number" value={settings.kcalGoal}
          onChange={e => setSettings(s => ({ ...s, kcalGoal: parseInt(e.target.value) || 2000 }))}
          className="w-full bg-[#f5f0e8] border border-[#c8c0b0] rounded p-2.5 font-mono text-sm text-[#1a1510] mb-4 focus:outline-none focus:border-[#2d5a27]" />
        <label className="block font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-1">Tu nombre</label>
        <input value={settings.name} onChange={e => setSettings(s => ({ ...s, name: e.target.value }))}
          placeholder="Nombre para el saludo"
          className="w-full bg-[#f5f0e8] border border-[#c8c0b0] rounded p-2.5 font-mono text-sm text-[#1a1510] mb-5 focus:outline-none focus:border-[#2d5a27]" />
        <button onClick={handleSave} className="w-full bg-[#1a1510] text-[#f5f0e8] font-mono text-sm uppercase tracking-widest py-3 rounded hover:opacity-80 transition-opacity">
          {saved ? '✓ Guardado' : 'Guardar'}
        </button>
      </div>

      <div className="bg-[#ede8de] border border-[#c0392b] rounded p-5">
        <h3 className="font-serif font-semibold text-lg text-[#c0392b] mb-4">Zona de peligro</h3>
        <button onClick={() => { if (confirm('¿Borrar comidas de hoy?')) { clearTodayMeals(); alert('Comidas de hoy eliminadas.') } }}
          className="w-full border border-[#c0392b] text-[#c0392b] font-mono text-xs uppercase tracking-widest py-2.5 rounded hover:bg-[#c0392b] hover:text-white transition-colors mb-3">
          Borrar comidas de hoy
        </button>
        <button onClick={() => { if (confirm('¿Borrar TODOS los datos? No se puede deshacer.')) { clearAllData(); alert('Todo eliminado.') } }}
          className="w-full bg-[#c0392b] text-white font-mono text-xs uppercase tracking-widest py-2.5 rounded hover:opacity-80 transition-opacity">
          Borrar todos los datos
        </button>
      </div>
    </div>
  )
}
