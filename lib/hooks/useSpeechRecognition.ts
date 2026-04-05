'use client'

import { useState, useCallback } from 'react'

export function useSpeechRecognition(lang = 'es-MX') {
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)

  const SR =
    typeof window !== 'undefined'
      ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      : null

  const supported = !!SR

  const start = useCallback(() => {
    if (!SR) return
    const recognition = new SR()
    recognition.lang = lang
    recognition.interimResults = false
    recognition.onstart = () => setListening(true)
    recognition.onresult = (e: any) => {
      setTranscript(e.results[0][0].transcript)
      setListening(false)
    }
    recognition.onerror = () => setListening(false)
    recognition.onend = () => setListening(false)
    recognition.start()
  }, [SR, lang])

  const reset = useCallback(() => setTranscript(''), [])

  return { transcript, listening, supported, start, reset }
}
