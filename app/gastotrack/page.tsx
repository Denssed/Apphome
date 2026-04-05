'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  loadAllExpenses, loadExpenseSettings, deleteExpenseEntry,
  ExpenseSettings, DEFAULT_EXPENSE_SETTINGS, Expense, ExpenseCategory, todayKey,
} from '@/lib/storage'
import ExpenseCard from '@/components/gastotrack/ExpenseCard'
import CategoryBadge from '@/components/gastotrack/CategoryBadge'

const CATS: ExpenseCategory[] = ['Comida','Transporte','Entretenimiento','Salud','Hogar','Ropa','Educación','Servicios','Otros']

export default function GastoOverview() {
  const [today, setToday] = useState<Expense[]>([])
  const [monthTotal, setMonthTotal] = useState(0)
  const [todayTotal, setTodayTotal] = useState(0)
  const [settings, setSettings] = useState<ExpenseSettings>(DEFAULT_EXPENSE_SETTINGS)
  const [byCat, setByCat] = useState<Record<string, number>>({})

  const load = useCallback(() => {
    const all = loadAllExpenses()
    const cfg = loadExpenseSettings()
    setSettings(cfg)
    const entries = all[todayKey()] ?? []
    setToday([...entries].reverse())
    setTodayTotal(entries.reduce((s, e) => s + e.amount, 0))

    const now = new Date()
    const prefix = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`
    let mTotal = 0
    const catMap: Record<string, number> = {}
    for (const [k, exps] of Object.entries(all)) {
      if (!k.startsWith(prefix)) continue
      for (const e of exps) { mTotal += e.amount; catMap[e.category] = (catMap[e.category]??0) + e.amount }
    }
    setMonthTotal(mTotal)
    setByCat(catMap)
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = (id: number) => {
    if (!confirm('¿Eliminar este gasto?')) return
    deleteExpenseEntry(id); load()
  }

  const sym = ['USD','MXN'].includes(settings.currency) ? '$' : settings.currency + ' '
  const pct = Math.min((monthTotal / settings.monthlyBudget) * 100, 100)
  const remaining = settings.monthlyBudget - monthTotal

  return (
    <div>
      {/* Month card */}
      <div className="bg-[#ede8de] border-2 border-[#1a1510] rounded p-5 mb-3">
        <p className="font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-1">Gasto del mes</p>
        <p className="font-mono text-sm text-[#7a7060] mb-1">
          <span className="font-serif font-black text-5xl text-[#8b4513] tracking-tighter leading-none">
            {sym}{monthTotal.toFixed(2)}
          </span>
        </p>
        <div className="h-1.5 bg-[#e3ddd1] rounded overflow-hidden mb-2">
          <div className="h-full rounded transition-all" style={{ width: `${pct}%`, background: pct >= 90 ? '#c0392b' : '#8b4513' }} />
        </div>
        <div className="flex justify-between">
          <span className="font-mono text-[10px] text-[#7a7060]">Presupuesto: {sym}{settings.monthlyBudget}</span>
          <span className={`font-mono text-[10px] font-medium ${remaining < 0 ? 'text-[#c0392b]' : 'text-[#2d5a27]'}`}>
            {remaining < 0 ? `Excedido ${sym}${Math.abs(remaining).toFixed(2)}` : `Restante ${sym}${remaining.toFixed(2)}`}
          </span>
        </div>
      </div>

      {/* Today card */}
      <div className="bg-[#f5ede6] border border-[#8b4513] rounded p-4 mb-5 flex items-center justify-between">
        <div>
          <p className="font-mono text-[10px] text-[#c4692a] uppercase tracking-widest">Hoy</p>
          <p className="font-serif font-semibold text-2xl text-[#8b4513] tracking-tight">{sym}{todayTotal.toFixed(2)}</p>
        </div>
        <p className="font-mono text-xs text-[#c4692a]">{today.length} gasto{today.length !== 1 ? 's' : ''}</p>
      </div>

      {/* By category */}
      {Object.keys(byCat).length > 0 && (
        <div className="mb-6">
          <p className="font-mono text-[10px] text-[#7a7060] uppercase tracking-widest mb-3">Por categoría</p>
          <div className="space-y-2">
            {CATS.filter(c => byCat[c]).map(cat => (
              <div key={cat} className="flex items-center gap-2">
                <CategoryBadge category={cat} size="sm" />
                <div className="flex-1 h-1 bg-[#e3ddd1] rounded overflow-hidden">
                  <div className="h-full bg-[#8b4513] rounded" style={{ width: `${Math.min((byCat[cat]/monthTotal)*100,100)}%` }} />
                </div>
                <span className="font-mono text-[10px] text-[#1a1510] font-medium w-14 text-right">{sym}{byCat[cat].toFixed(0)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Today list */}
      <p className="font-serif font-semibold text-lg text-[#1a1510] tracking-tight mb-3">Gastos de hoy</p>
      {today.length === 0
        ? <p className="font-mono text-sm text-[#7a7060] italic">Sin gastos registrados hoy.</p>
        : today.map(e => <ExpenseCard key={e.id} expense={e} onDelete={handleDelete} />)
      }
    </div>
  )
}
