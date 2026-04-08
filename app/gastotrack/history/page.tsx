'use client'

import { useState, useEffect, useCallback } from 'react'
import { loadAllExpenses, loadExpenseSettings, deleteExpenseEntry, DEFAULT_EXPENSE_SETTINGS, Expense, ExpenseCategory } from '@/lib/storage'
import ExpenseCard from '@/components/gastotrack/ExpenseCard'
import { CAT_COLORS } from '@/components/gastotrack/CategoryBadge'
import DonutChart, { DonutSegment } from '@/components/gastotrack/DonutChart'

const ALL_CATS: (ExpenseCategory | 'Todos')[] = ['Todos','Comida','Transporte','Entretenimiento','Salud','Hogar','Ropa','Educación','Servicios','Otros']
const PERIODS = ['Esta semana', 'Este mes', '3 meses'] as const
type Period = typeof PERIODS[number]

function getDateRange(period: Period): string {
  const now = new Date()
  if (period === 'Esta semana') {
    const d = new Date(now); d.setDate(d.getDate() - 6)
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  }
  if (period === 'Este mes') {
    return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-01`
  }
  const d = new Date(now); d.setMonth(d.getMonth() - 2); d.setDate(1)
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-01`
}

export default function ExpenseHistory() {
  const [groups, setGroups] = useState<[string, Expense[]][]>([])
  const [filter, setFilter] = useState<ExpenseCategory | 'Todos'>('Todos')
  const [period, setPeriod] = useState<Period>('Este mes')
  const [sym, setSym] = useState('$')
  const [byCat, setByCat] = useState<Record<string, number>>({})

  const load = useCallback(() => {
    const all = loadAllExpenses()
    const cfg = loadExpenseSettings()
    setSym(['USD','MXN'].includes(cfg.currency) ? '$' : cfg.currency + ' ')
    const sorted = Object.entries(all).sort(([a],[b]) => b.localeCompare(a))
    setGroups(sorted)
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = (id: number) => {
    if (!confirm('¿Eliminar?')) return
    deleteExpenseEntry(id); load()
  }

  const formatDate = (key: string) => new Date(key + 'T12:00:00').toLocaleDateString('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long',
  })

  const minDate = getDateRange(period)

  const periodGroups = groups
    .filter(([date]) => date >= minDate)
    .map(([date, exps]) => [date, filter === 'Todos' ? exps : exps.filter(e => e.category === filter)] as [string, Expense[]])
    .filter(([, exps]) => exps.length > 0)

  const periodTotal = periodGroups.reduce((s, [, exps]) => s + exps.reduce((ss, e) => ss + e.amount, 0), 0)

  // Build donut segments from period+filter data
  const catMap: Record<string, number> = {}
  for (const [, exps] of periodGroups) {
    for (const e of exps) {
      catMap[e.category] = (catMap[e.category] ?? 0) + e.amount
    }
  }
  const segments: DonutSegment[] = Object.entries(catMap).map(([cat, val]) => ({
    category: cat,
    value: val,
    color: CAT_COLORS[cat as ExpenseCategory]?.dot ?? '#9ca3af',
  }))

  return (
    <div className="space-y-4">
      {/* Donut chart + period selector */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-[#575c60] mb-3">Distribución por categoría</h2>

        {/* Period chips */}
        <div className="flex gap-2 mb-4">
          {PERIODS.map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="text-xs font-medium px-3 py-1.5 rounded-full transition-all"
              style={period === p
                ? { background: 'linear-gradient(135deg, #4555a8, #6b7fd4)', color: '#fff' }
                : { background: '#F3F7FB', color: '#575c60' }}
            >
              {p}
            </button>
          ))}
        </div>

        {segments.length > 0 ? (
          <>
            <div className="flex justify-center mb-4">
              <DonutChart
                segments={segments}
                total={periodTotal}
                label={`${sym}${periodTotal.toFixed(0)}`}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {segments.map(seg => {
                const pct = ((seg.value / periodTotal) * 100).toFixed(0)
                return (
                  <div key={seg.category} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: seg.color }} />
                    <span className="text-xs text-[#575c60] flex-1 truncate">{seg.category}</span>
                    <span className="text-xs font-semibold text-[#2a2f32]">{pct}%</span>
                  </div>
                )
              })}
            </div>
          </>
        ) : (
          <div className="py-6 text-center text-sm text-[#575c60]">Sin datos para este período</div>
        )}
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4">
        {ALL_CATS.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className="shrink-0 text-[10px] font-medium px-3 py-1.5 rounded-full transition-all"
            style={filter === cat
              ? { background: '#4555a8', color: '#fff' }
              : { background: '#fff', color: '#575c60' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grouped list */}
      {periodGroups.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <p className="text-sm text-[#575c60]">Sin gastos registrados.</p>
        </div>
      ) : (
        periodGroups.map(([date, exps]) => (
          <div key={date}>
            <div className="flex justify-between items-baseline mb-2 px-1">
              <span className="text-xs font-semibold text-[#2a2f32] capitalize">{formatDate(date)}</span>
              <span className="text-xs font-bold text-[#4555a8]">
                {sym}{exps.reduce((s, e) => s + e.amount, 0).toFixed(2)}
              </span>
            </div>
            {[...exps].reverse().map(e => (
              <ExpenseCard key={e.id} expense={e} onDelete={handleDelete} />
            ))}
          </div>
        ))
      )}
    </div>
  )
}
