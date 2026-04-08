'use client'

export default function VoiceButton({
  listening,
  supported,
  onPress,
}: {
  listening: boolean
  supported: boolean
  onPress: () => void
}) {
  if (!supported) return (
    <p className="text-xs text-[#575c60] italic">Voz no disponible en este navegador</p>
  )

  return (
    <button
      onClick={onPress}
      disabled={listening}
      className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
        listening
          ? 'bg-red-50 text-red-500 ring-2 ring-red-200'
          : 'bg-[#F3F7FB] text-[#4555a8] hover:bg-[#e3e9ee]'
      }`}
    >
      <span className="text-base">{listening ? '●' : '🎤'}</span>
      {listening ? 'Escuchando...' : 'Hablar'}
    </button>
  )
}
