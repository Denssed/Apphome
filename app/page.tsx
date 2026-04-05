import Link from 'next/link'

const APPS = [
  {
    id: 'nutritrack',
    title: 'Nutri', subtitle: 'Track',
    description: 'Registra comidas con IA, controla macronutrientes, micronutrientes y el costo de tu alimentación.',
    tag: 'Nutrición · IA',
    accent: '#2d5a27', accentBg: '#e8f0e6',
    href: '/nutritrack',
  },
  {
    id: 'gastotrack',
    title: 'Gasto', subtitle: 'Track',
    description: 'Registra gastos por voz o texto. La IA extrae monto, categoría y negocio automáticamente.',
    tag: 'Finanzas · IA',
    accent: '#8b4513', accentBg: '#f5ede6',
    href: '/gastotrack',
  },
]

export default function Home() {
  const now = new Date()
  const dateStr = now.toLocaleDateString('es-ES', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <main className="min-h-screen bg-[#f5f0e8] px-6 py-10 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h1 className="font-serif font-black text-4xl text-[#1a1510] tracking-tight leading-none">
            App<span className="font-serif font-light italic text-[#2d5a27]">home</span>
          </h1>
          <p className="font-mono text-[11px] text-[#7a7060] uppercase tracking-widest mt-1">{dateStr}</p>
        </div>
        <span className="bg-[#e3ddd1] border border-[#c8c0b0] rounded-full px-3 py-1 font-mono text-[11px] text-[#7a7060] mt-1">
          {APPS.length} apps
        </span>
      </div>

      {/* Divider */}
      <div className="h-0.5 bg-[#1a1510] mb-6" />

      {/* Tagline */}
      <p className="font-serif font-light text-3xl text-[#1a1510] leading-tight mb-8 tracking-tight">
        Tu colección de{' '}
        <span className="font-serif font-black">mini-aplicaciones</span>
      </p>

      {/* Cards */}
      <div className="flex flex-col gap-4">
        {APPS.map(app => (
          <Link key={app.id} href={app.href} className="group block">
            <div className="bg-[#ede8de] border-2 border-[#1a1510] rounded overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-1" style={{ background: app.accent }} />
              <div className="p-5">
                <span
                  className="inline-block rounded text-[10px] font-mono font-medium uppercase tracking-widest px-2 py-1 mb-3"
                  style={{ background: app.accentBg, color: app.accent }}
                >
                  {app.tag}
                </span>
                <h2 className="font-serif font-black text-4xl tracking-tight leading-none mb-2" style={{ color: '#1a1510' }}>
                  {app.title}
                  <span className="font-serif font-light italic" style={{ color: app.accent }}>
                    {app.subtitle}
                  </span>
                </h2>
                <p className="font-mono text-sm text-[#7a7060] leading-relaxed mb-4">{app.description}</p>
                <div className="border-t border-[#c8c0b0] pt-3">
                  <span className="font-mono text-xs uppercase tracking-widest font-medium" style={{ color: app.accent }}>
                    Abrir →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
