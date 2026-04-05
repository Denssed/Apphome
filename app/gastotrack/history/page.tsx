'use client'

import { useState, useEffect, useCallback } from 'react'
import { loadAllExpenses, loadExpenseSettings, deleteExpenseEntry, DEFAULT_EXPENSE_SETTINGS, Expense, ExpenseCategory } from '@/lib/storage'
import ExpenseCard from '@/components/gastotrack/ExpenseCard'
import CategoryBadge from '@/components/gastotrack/CategoryBadge'

const ALL_CATS: (ExpenseCategory | 'Todos')[] = ['Todos','Comida','Transporte','Entretenimiento','Salud','Hogar','Ropa','Educación','Servicios','Otros']

export default function ExpenseHistory() {
  const [groups, setGroups] = useState<[string, Expense[]][]>([])
  const [filter, setFilter] = useState<ExpenseCategory | 'Todos'>('Todos')
  const [total, setTotal] = useState(0)
  const [sym, setSym] = useState('$')

  const load = useCallback(() => {
    const all = loadAllExpenses()
    const cfg = loadExpenseSettings()
    setSym(['USD','MXN'].includes(cfg.currency) ? '$' : cfg.currency + ' ')
    const sorted = Object.entries(all).sort(([a],[b]) => b.localeCompare(a))
    setGroups(sorted)
    setTotal(sorted.reduce((s,[,exps]) => s + exps.reduce((ss,e) => ss + e.amount, 0), 0))
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = (id: number) => {
    if (!confirm('¿Eliminar?')) return
    deleteExpenseEntry(id); load()
  }

  const formatDate = (key: string) => new Date(key + 'T12:00:00').toLocaleDateString('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long'
  })

  const filtered = groups
    .map(([date, exps]) => [date, filter === 'Todos' ? exps : exps.filter(e => e.category === filter)] as [string, Expense[]])
    .filter(([,exps]) => exps.length > 0)

  return (
    <div>
      <div className="flex justify-between items-baseline mb-5">
        <h2 className="font-serif font-semibold text-2xl text-[#1a1510] tracking-tight">Historial</h2>
        <span className="font-serif font-semibold text-xl text-[#8b4513] tracking-tight">{sym}{total.toFixed(2)}</span>
      </div>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5 -mx-6 px-6">
        {ALL_CATS.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`shrink-0 font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded border transition-colors ${
              filter === cat ? 'bg-[#1a1510] border-[#1a1510] text-[#f5f0e8]' : 'bg-[#ede8de] border-[#c8c0b0] text-[#7a7060] hover:border-[#1a1510]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0
        ? <p className="font-mono text-sm text-[#7a7060] italic">Sin gastos registrados.</p>
        : filtered.map(([date, exps]) => (
          <div key={date} className="mb-6">
            <div className="flex justify-between items-baseline mb-2 pb-2 border-b border-[#c8c0b0]">
              <span className="font-mono text-xs text-[#1a1510] font-medium capitalize">{formatDate(date)}</span>
              <span className="font-serif font-semibold text-sm text-[#8b4513]">{sym}{exps.reduce((s,e) => s+e.amount,0).toFixed(2)}</span>
            </div>
            {[...exps].reverse().map(e => <ExpenseCard key={e.id} expense={e} onDelete={handleDelete} />)}
          </div>
        ))
      }
    </div>
  )
}
