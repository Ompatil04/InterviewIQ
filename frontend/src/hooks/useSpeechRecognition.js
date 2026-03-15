import { useState, useRef, useCallback, useEffect } from 'react'

export function useSpeechRecognition() {
  const [listening, setListening]     = useState(false)
  const [transcript, setTranscript]   = useState('')
  const [supported, setSupported]     = useState(false)
  const recRef = useRef(null)

  useEffect(() => {
    setSupported(!!(window.SpeechRecognition || window.webkitSpeechRecognition))
  }, [])

  const start = useCallback((onInterim) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return

    const rec = new SR()
    rec.continuous      = true
    rec.interimResults  = true
    rec.lang            = 'en-US'

    rec.onresult = e => {
      const text = Array.from(e.results).map(r => r[0].transcript).join('')
      setTranscript(text)
      onInterim?.(text)
    }

    rec.onerror = err => {
      console.error('Speech recognition error:', err)
      setListening(false)
    }

    rec.onend = () => setListening(false)

    rec.start()
    recRef.current = rec
    setListening(true)
  }, [])

  const stop = useCallback(() => {
    recRef.current?.stop()
    setListening(false)
  }, [])

  const reset = useCallback(() => setTranscript(''), [])

  return { listening, transcript, supported, start, stop, reset }
}