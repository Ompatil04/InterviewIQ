import { CheckCircle2, XCircle, Lightbulb, ChevronRight, Trophy } from 'lucide-react'
import ScoreBadge from './ScoreBadge'

export default function FeedbackCard({ feedback, onNext, isLast }) {
  return (
    <div className="card animate-slide-up space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="text-lg font-bold text-white">AI Feedback</h3>
        <ScoreBadge score={feedback.score} grade={feedback.grade} />
      </div>

      <p className="text-gray-300 text-sm leading-relaxed pl-4"
        style={{ borderLeft: '2px solid rgba(16,185,129,0.4)' }}>
        {feedback.summary}
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        {feedback.strengths?.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: '#34d399' }}>
              <CheckCircle2 size={13} /> Strengths
            </h4>
            <ul className="space-y-1.5">
              {feedback.strengths.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex gap-2">
                  <span style={{ color: '#34d399' }} className="shrink-0 mt-0.5">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {feedback.improvements?.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: '#f87171' }}>
              <XCircle size={13} /> Improve
            </h4>
            <ul className="space-y-1.5">
              {feedback.improvements.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex gap-2">
                  <span style={{ color: '#f87171' }} className="shrink-0 mt-0.5">✗</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {feedback.modelAnswer && (
        <div className="rounded-xl p-4 space-y-2"
          style={{ background: 'rgba(20,184,166,0.08)', border: '1px solid rgba(20,184,166,0.2)' }}>
          <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
            style={{ color: '#2dd4bf' }}>
            <Lightbulb size={13} /> Model Answer
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed">{feedback.modelAnswer}</p>
        </div>
      )}

      <button onClick={onNext} className="btn-primary w-full flex items-center justify-center gap-2">
        {isLast
          ? <><Trophy size={16} /> View Final Results</>
          : <>Next Question <ChevronRight size={16} /></>
        }
      </button>
    </div>
  )
}