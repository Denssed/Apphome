'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface Tab { label: string; href: string; icon: string }

interface Props {
  tabs: Tab[]
  accentColor: string
}

export default function TabBar({ tabs, accentColor }: Props) {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#f5f0e8] border-t-2 border-[#1a1510] z-50">
      <div className="max-w-2xl mx-auto flex">
        {tabs.map(tab => {
          const active = pathname === tab.href || (tab.href !== '/' && pathname.startsWith(tab.href))
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-opacity hover:opacity-70"
            >
              <span
                className="text-lg font-mono"
                style={{ color: active ? accentColor : '#7a7060' }}
              >
                {tab.icon}
              </span>
              <span
                className="text-[9px] font-mono uppercase tracking-widest"
                style={{ color: active ? accentColor : '#7a7060' }}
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
