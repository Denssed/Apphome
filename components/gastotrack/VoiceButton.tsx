'use client'

export default function VoiceButton({ listening, supported, onPress }: {
  listening: boolean; supported: boolean; onPress: () => void
}) {
  if (!supported) return (
    <p className="font-mono text-xs text-[#7a7060] italic">Voz no disponible en este navegador</p>
  )

  return (
    <button
      onClick={onPress}
      disabled={listening}
      className={`flex items-center gap-2 border-2 rounded px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
        listening
          ? 'border-[#c0392b] bg-red-50 text-[#c0392b]'
          : 'border-[#8b4513] bg-[#f5ede6] text-[#8b4513] hover:bg-[#8b4513] hover:text-white'
      }`}
    >
      <span>{listening ? '●' : '🎤'}</span>
      {listening ? 'Escuchando...' : 'Hablar'}
    </button>
  )
}
