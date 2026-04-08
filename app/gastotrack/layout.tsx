import Link from 'next/link'
import GastoTabBar from '@/components/gastotrack/GastoTabBar'

export default function GastoTrackLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F3F7FB] pb-24">
      {/* Header */}
      <header className="bg-white px-5 py-4 flex items-center justify-between shadow-sm">
        <Link
          href="/"
          className="text-xs font-medium text-[#575c60] hover:text-[#2a2f32] transition-colors flex items-center gap-1"
        >
          ← Inicio
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #4555a8, #c9cfff)' }}>
            G
          </div>
          <h1 className="text-base font-bold text-[#2a2f32]">
            Gasto<span className="text-[#4555a8]">Track</span>
          </h1>
        </div>
        <div className="w-12" />
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5">
        {children}
      </main>

      <GastoTabBar />
    </div>
  )
}
