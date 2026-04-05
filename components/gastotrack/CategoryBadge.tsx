import { ExpenseCategory } from '@/lib/storage'

const COLORS: Record<ExpenseCategory, { bg: string; text: string }> = {
  Comida:          { bg: '#e8f0e6', text: '#2d5a27' },
  Transporte:      { bg: '#e8eef8', text: '#2c4a8c' },
  Entretenimiento: { bg: '#f5e8ee', text: '#7a1f3d' },
  Salud:           { bg: '#e8f5ee', text: '#27ae60' },
  Hogar:           { bg: '#f5ede6', text: '#8b4513' },
  Ropa:            { bg: '#f5f0e0', text: '#6b4a00' },
  Educación:       { bg: '#e8f2f0', text: '#2d6b5a' },
  Servicios:       { bg: '#e3ddd1', text: '#7a7060' },
  Otros:           { bg: '#e3ddd1', text: '#7a7060' },
}

export default function CategoryBadge({
  category, size = 'md'
}: {
  category: ExpenseCategory; size?: 'sm' | 'md'
}) {
  const c = COLORS[category] ?? COLORS['Otros']
  return (
    <span
      className={`inline-block rounded font-mono uppercase tracking-widest font-medium ${size === 'sm' ? 'text-[9px] px-1.5 py-0.5' : 'text-[10px] px-2 py-1'}`}
      style={{ background: c.bg, color: c.text }}
    >
      {category}
    </span>
  )
}
