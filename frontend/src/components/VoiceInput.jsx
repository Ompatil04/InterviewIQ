import { Mic, MicOff } from 'lucide-react'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'

export default function VoiceInput({ onTranscript }) {
  const { listening, supported, start, stop } = useSpeechRecognition()

  if (!supported) return (
    <span className="text-xs text-gray-600 italic">Voice not supported</span>
  )

  const toggle = () => {
    if (listening) {
      stop()
    } else {
      start(t => onTranscript(t))
    }
  }

  return (
    <button onClick={toggle} title={listening ? 'Stop' : 'Speak your answer'}
      className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-all
        ${listening
          ? 'border-red-500/50 text-red-400 bg-red-500/10 animate-pulse'
          : 'border-gray-700 text-gray-400 hover:border-indigo-500/50 hover:text-indigo-400'
        }`}>
      {listening ? <MicOff size={13} /> : <Mic size={13} />}
      {listening ? 'Stop Recording' : 'Voice Input'}
    </button>
  )
}