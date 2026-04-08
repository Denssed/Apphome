import { ExpenseCategory } from '@/lib/storage'

export const CAT_COLORS: Record<ExpenseCategory, { bg: string; text: string; dot: string }> = {
  Comida:          { bg: '#DCFCE7', text: '#15803D', dot: '#16a34a' },
  Transporte:      { bg: '#DBEAFE', text: '#1D4ED8', dot: '#2563eb' },
  Entretenimiento: { bg: '#EDE9FE', text: '#6D28D9', dot: '#7c3aed' },
  Salud:           { bg: '#D1FAE5', text: '#065F46', dot: '#059669' },
  Hogar:           { bg: '#FFEDD5', text: '#C2410C', dot: '#ea580c' },
  Ropa:            { bg: '#FCE7F3', text: '#BE185D', dot: '#db2777' },
  Educación:       { bg: '#CFFAFE', text: '#0E7490', dot: '#0891b2' },
  Servicios:       { bg: '#F1F5F9', text: '#475569', dot: '#64748b' },
  Otros:           { bg: '#F3F4F6', text: '#374151', dot: '#9ca3af' },
}

export default function CategoryBadge({
  category,
  size = 'md',
}: {
  category: ExpenseCategory
  size?: 'sm' | 'md'
}) {
  const c = CAT_COLORS[category] ?? CAT_COLORS['Otros']
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${
        size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
      }`}
      style={{ background: c.bg, color: c.text }}
    >
      <span
        className="rounded-full shrink-0"
        style={{ background: c.dot, width: size === 'sm' ? 5 : 6, height: size === 'sm' ? 5 : 6 }}
      />
      {category}
    </span>
  )
}
