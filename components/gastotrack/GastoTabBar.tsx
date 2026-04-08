'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { label: 'Resumen',   href: '/gastotrack',          icon: '◉' },
  { label: 'Registrar', href: '/gastotrack/log',       icon: '+' },
  { label: 'Historial', href: '/gastotrack/history',   icon: '≡' },
  { label: 'Ajustes',   href: '/gastotrack/settings',  icon: '⚙' },
]

export default function GastoTabBar() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-[#e3e9ee] z-50">
      <div className="max-w-2xl mx-auto flex">
        {TABS.map(tab => {
          const active = pathname === tab.href ||
            (tab.href !== '/gastotrack' && pathname.startsWith(tab.href))
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex-1 flex flex-col items-center justify-center py-3 gap-0.5 transition-opacity"
            >
              <span
                className={`text-lg transition-all ${active ? 'scale-110' : 'opacity-40'}`}
                style={{ color: active ? '#4555a8' : '#2a2f32' }}
              >
                {tab.icon}
              </span>
              <span
                className="text-[9px] font-medium"
                style={{ color: active ? '#4555a8' : '#9ca3af' }}
              >
                {tab.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
