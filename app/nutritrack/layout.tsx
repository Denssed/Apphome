import TabBar from '@/components/TabBar'

const TABS = [
  { label: 'Resumen', href: '/nutritrack', icon: '◉' },
  { label: 'Registrar', href: '/nutritrack/log', icon: '+' },
  { label: 'Inventario', href: '/nutritrack/inventory', icon: '▣' },
  { label: 'Ajustes', href: '/nutritrack/settings', icon: '◎' },
]

export default function NutriTrackLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f5f0e8] pb-20">
      <header className="bg-[#f5f0e8] border-b-2 border-[#1a1510] px-6 py-4 flex items-center justify-between">
        <a href="/" className="font-mono text-xs text-[#7a7060] uppercase tracking-widest hover:text-[#1a1510]">
          ← Inicio
        </a>
        <h1 className="font-serif font-black text-xl text-[#1a1510] tracking-tight">
          Nutri<span className="font-serif font-light italic text-[#2d5a27]">Track</span>
        </h1>
        <div className="w-12" />
      </header>

      <main className="max-w-2xl mx-auto px-6 py-6">
        {children}
      </main>

      <TabBar tabs={TABS} accentColor="#2d5a27" />
    </div>
  )
}
