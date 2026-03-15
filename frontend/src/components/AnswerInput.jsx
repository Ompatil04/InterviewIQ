import { Loader2, Send } from 'lucide-react'
import VoiceInput from './VoiceInput'

export default function AnswerInput({ value, onChange, onSubmit, loading }) {
  const handleVoice = transcript => onChange(transcript)

  return (
    <div className="card animate-slide-up space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-gray-400">
          Your Answer
        </label>
        <VoiceInput onTranscript={handleVoice} />
      </div>

      <textarea
        rows={6}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Type your answer here, or click 'Voice Input' to speak..."
        className="input-base text-sm text-gray-200"
        disabled={loading}
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-600">
          {value.length} characters
          {value.split(/\s+/).filter(Boolean).length > 0 &&
            ` · ${value.split(/\s+/).filter(Boolean).length} words`}
        </span>
        <button
          onClick={onSubmit}
          disabled={!value.trim() || loading}
          className="btn-primary flex items-center gap-2">
          {loading
            ? <><Loader2 size={16} className="animate-spin" /> Evaluating...</>
            : <><Send size={16} /> Submit Answer</>
          }
        </button>
      </div>
    </div>
  )
}