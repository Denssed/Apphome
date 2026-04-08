'use client'

import { useState } from 'react'
import { Expense } from '@/lib/storage'
import CategoryBadge from './CategoryBadge'

export default function ExpenseCard({
  expense,
  onDelete,
}: {
  expense: Expense
  onDelete: (id: number) => void
}) {
  const [open, setOpen] = useState(false)
  const time = new Date(expense._time).toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
  })
  const sym = ['USD', 'MXN'].includes(expense.currency) ? '$' : expense.currency + ' '

  return (
    <div className="bg-white rounded-2xl shadow-sm mb-3 overflow-hidden">
      <button className="w-full text-left px-4 py-4" onClick={() => setOpen(v => !v)}>
        <div className="flex justify-between items-start gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#2a2f32] truncate mb-1.5">
              {expense.description}
            </p>
            <div className="flex items-center gap-2">
              <CategoryBadge category={expense.category} size="sm" />
              <span className="text-[10px] text-[#575c60]">{time}</span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-base font-bold text-[#4555a8]">
              {sym}{expense.amount.toFixed(2)}
            </p>
            <span className="text-[10px] text-[#575c60]">{open ? '▲' : '▼'}</span>
          </div>
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 border-t border-[#F3F7FB] space-y-2 pt-3">
          {expense.merchant && (
            <p className="text-xs text-[#575c60]">
              <span className="text-[#2a2f32] font-medium">Negocio: </span>
              {expense.merchant}
            </p>
          )}
          {expense.rawInput && (
            <p className="text-xs text-[#575c60] italic">"{expense.rawInput}"</p>
          )}
          <button
            onClick={() => onDelete(expense.id)}
            className="mt-1 text-xs font-medium text-red-500 border border-red-200 rounded-full px-3 py-1 hover:bg-red-50 transition-colors"
          >
            × Eliminar
          </button>
        </div>
      )}
    </div>
  )
}
