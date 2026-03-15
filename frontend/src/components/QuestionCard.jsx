const DIFF = {
    easy:   { color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.3)'  },
    medium: { color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.3)'  },
    hard:   { color: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.3)' },
  }
  
  export default function QuestionCard({ question, index, role, total }) {
    const d = DIFF[question.difficulty] ?? DIFF.medium
    return (
      <div className="card animate-slide-up space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge" style={{ color: '#34d399', border: '1px solid rgba(52,211,153,0.3)', background: 'rgba(52,211,153,0.08)' }}>
            Q{index}/{total}
          </span>
          <span className="badge" style={{ color: d.color, border: `1px solid ${d.border}`, background: d.bg }}>
            {question.difficulty}
          </span>
          <span className="badge text-gray-400" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}>
            {question.topic}
          </span>
          <span className="ml-auto text-xs text-gray-600">{role}</span>
        </div>
        <p className="text-lg font-medium leading-relaxed text-gray-100">{question.text}</p>
      </div>
    )
  }