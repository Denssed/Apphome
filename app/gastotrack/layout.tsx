import TabBar from '@/components/TabBar'

const TABS = [
  { label: 'Resumen', href: '/gastotrack', icon: '$' },
  { label: 'Registrar', href: '/gastotrack/log', icon: '+' },
  { label: 'Historial', href: '/gastotrack/history', icon: '◈' },
  { label: 'Ajustes', href: '/gastotrack/settings', icon: '◎' },
]

export default function GastoTrackLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f5f0e8] pb-20">
      {/* Header */}
      <header className="bg-[#f5f0e8] border-b-2 border-[#1a1510] px-6 py-4 flex items-center justify-between">
        <a href="/" className="font-mono text-xs text-[#7a7060] uppercase tracking-widest hover:text-[#1a1510]">
          ← Inicio
        </a>
        <h1 className="font-serif font-black text-xl text-[#1a1510] tracking-tight">
          Gasto<span className="font-serif font-light italic text-[#8b4513]">Track</span>
        </h1>
        <div className="w-12" />
      </header>

      <main className="max-w-2xl mx-auto px-6 py-6">
        {children}
      </main>

      <TabBar tabs={TABS} accentColor="#8b4513" />
    </div>
  )
}
