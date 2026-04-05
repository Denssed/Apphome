'use client'

import { useState } from 'react'
import { Expense } from '@/lib/storage'
import CategoryBadge from './CategoryBadge'

export default function ExpenseCard({ expense, onDelete }: { expense: Expense; onDelete: (id: number) => void }) {
  const [open, setOpen] = useState(false)
  const time = new Date(expense._time).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
  const sym = ['USD', 'MXN'].includes(expense.currency) ? '$' : expense.currency + ' '

  return (
    <div className="bg-[#ede8de] border border-[#c8c0b0] rounded p-4 mb-2">
      <button className="w-full text-left" onClick={() => setOpen(v => !v)}>
        <div className="flex justify-between items-start">
          <div className="flex-1 mr-3">
            <p className="font-mono font-medium text-sm text-[#1a1510] mb-1.5">{expense.description}</p>
            <div className="flex items-center gap-2">
              <CategoryBadge category={expense.category} size="sm" />
              <span className="font-mono text-[10px] text-[#7a7060]">{time}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="font-serif font-semibold text-lg text-[#8b4513] tracking-tight">
              {sym}{expense.amount.toFixed(2)}
            </p>
            <span className="font-mono text-[10px] text-[#7a7060]">{open ? '▲' : '▼'}</span>
          </div>
        </div>
      </button>

      {open && (
        <div className="mt-3 pt-3 border-t border-[#c8c0b0] space-y-1">
          {expense.merchant && (
            <p className="font-mono text-xs text-[#7a7060]">
              <span className="text-[#1a1510] font-medium">Negocio: </span>{expense.merchant}
            </p>
          )}
          {expense.rawInput && (
            <p className="font-mono text-xs text-[#7a7060] italic">"{expense.rawInput}"</p>
          )}
          <button
            onClick={() => onDelete(expense.id)}
            className="mt-2 text-xs font-mono uppercase tracking-wider text-[#c0392b] border border-[#c0392b] rounded px-2 py-1 hover:bg-[#c0392b] hover:text-white transition-colors"
          >
            × Eliminar
          </button>
        </div>
      )}
    </div>
  )
}
