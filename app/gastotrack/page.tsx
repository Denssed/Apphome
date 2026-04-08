'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import {
  loadAllExpenses, loadExpenseSettings, deleteExpenseEntry,
  ExpenseSettings, DEFAULT_EXPENSE_SETTINGS, Expense, ExpenseCategory, todayKey,
} from '@/lib/storage'
import ExpenseCard from '@/components/gastotrack/ExpenseCard'
import CategoryBadge, { CAT_COLORS } from '@/components/gastotrack/CategoryBadge'
import DonutChart, { DonutSegment } from '@/components/gastotrack/DonutChart'

const CATS: ExpenseCategory[] = ['Comida','Transporte','Entretenimiento','Salud','Hogar','Ropa','Educación','Servicios','Otros']

export default function GastoOverview() {
  const [today, setToday] = useState<Expense[]>([])
  const [monthTotal, setMonthTotal] = useState(0)
  const [settings, setSettings] = useState<ExpenseSettings>(DEFAULT_EXPENSE_SETTINGS)
  const [byCat, setByCat] = useState<Record<string, number>>({})

  const load = useCallback(() => {
    const all = loadAllExpenses()
    const cfg = loadExpenseSettings()
    setSettings(cfg)
    const entries = all[todayKey()] ?? []
    setToday([...entries].reverse())

    const now = new Date()
    const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
    let mTotal = 0
    const catMap: Record<string, number> = {}
    for (const [k, exps] of Object.entries(all)) {
      if (!k.startsWith(prefix)) continue
      for (const e of exps) {
        mTotal += e.amount
        catMap[e.category] = (catMap[e.category] ?? 0) + e.amount
      }
    }
    setMonthTotal(mTotal)
    setByCat(catMap)
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = (id: number) => {
    if (!confirm('¿Eliminar este gasto?')) return
    deleteExpenseEntry(id); load()
  }

  const sym = ['USD', 'MXN'].includes(settings.currency) ? '$' : settings.currency + ' '

  const segments: DonutSegment[] = CATS
    .filter(c => byCat[c])
    .map(c => ({
      category: c,
      value: byCat[c],
      color: CAT_COLORS[c]?.dot ?? '#9ca3af',
    }))

  return (
    <div className="space-y-4">
      {/* Donut chart card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-[#575c60] mb-4">Gastos del mes</h2>

        {monthTotal > 0 ? (
          <>
            <div className="flex justify-center mb-5">
              <DonutChart
                segments={segments}
                total={monthTotal}
                label={`${sym}${monthTotal.toFixed(0)}`}
              />
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-2">
              {segments.map(seg => {
                const pct = ((seg.value / monthTotal) * 100).toFixed(0)
                return (
                  <div key={seg.category} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ background: seg.color }}
                    />
                    <span className="text-xs text-[#575c60] flex-1 truncate">{seg.category}</span>
                    <span className="text-xs font-semibold text-[#2a2f32]">{pct}%</span>
                  </div>
                )
              })}
            </div>

            {/* Budget bar */}
            {settings.monthlyBudget > 0 && (
              <div className="mt-4 pt-4 border-t border-[#F3F7FB]">
                <div className="flex justify-between text-xs text-[#575c60] mb-1.5">
                  <span>Presupuesto: {sym}{settings.monthlyBudget}</span>
                  <span className={monthTotal > settings.monthlyBudget ? 'text-red-500 font-medium' : 'text-green-600 font-medium'}>
                    {monthTotal > settings.monthlyBudget
                      ? `Excedido ${sym}${(monthTotal - settings.monthlyBudget).toFixed(0)}`
                      : `Restante ${sym}${(settings.monthlyBudget - monthTotal).toFixed(0)}`}
                  </span>
                </div>
                <div className="h-1.5 bg-[#F3F7FB] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min((monthTotal / settings.monthlyBudget) * 100, 100)}%`,
                      background: monthTotal > settings.monthlyBudget ? '#ef4444' : 'linear-gradient(90deg, #4555a8, #c9cfff)',
                    }}
                  />
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center py-8 text-center">
            <span className="text-4xl mb-3">💸</span>
            <p className="text-sm text-[#575c60]">Sin gastos este mes</p>
          </div>
        )}
      </div>

      {/* Today's expenses */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-[#2a2f32]">Gastos de hoy</h2>
          {today.length > 0 && (
            <span className="text-xs text-[#575c60]">{today.length} gasto{today.length !== 1 ? 's' : ''}</span>
          )}
        </div>

        {today.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <p className="text-sm text-[#575c60]">Sin gastos registrados hoy.</p>
          </div>
        ) : (
          today.map(e => <ExpenseCard key={e.id} expense={e} onDelete={handleDelete} />)
        )}
      </div>

      {/* FAB */}
      <Link
        href="/gastotrack/log"
        className="fixed bottom-20 right-4 flex items-center gap-2 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-lg transition-opacity hover:opacity-90"
        style={{ background: 'linear-gradient(135deg, #4555a8, #6b7fd4)' }}
      >
        + Registrar gasto
      </Link>
    </div>
  )
}
