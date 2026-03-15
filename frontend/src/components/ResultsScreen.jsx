import { RotateCcw } from 'lucide-react'

function getGrade(avg) {
  if (avg >= 90) return 'A'
  if (avg >= 80) return 'B'
  if (avg >= 70) return 'C'
  if (avg >= 60) return 'D'
  return 'F'
}

function getMessage(avg) {
  if (avg >= 85) return "Outstanding! You're interview-ready. 🚀"
  if (avg >= 70) return "Good job! A bit more practice and you'll nail it. 💪"
  if (avg >= 55) return "Decent start. Focus on weak areas and keep going. 📚"
  return "Don't give up! Review the feedback and try again. 🔄"
}

const GRADE_COLOR = {
  A: '#34d399', B: '#2dd4bf', C: '#fbbf24', D: '#fb923c', F: '#f87171'
}

export default function ResultsScreen({ scores, onReset }) {
  const avg   = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  const grade = getGrade(avg)
  const best  = Math.max(...scores)
  const worst = Math.min(...scores)
  const color = GRADE_COLOR[grade]

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Main Score */}
      <div className="card text-center space-y-4 py-10">
        <div className="text-5xl">🎉</div>
        <h2 className="text-3xl font-bold text-white">Interview Complete!</h2>
        <div className="text-8xl font-black" style={{ color }}>{avg}</div>
        <div className="text-3xl font-bold" style={{ color }}>Grade {grade}</div>
        <p className="text-gray-400 max-w-sm mx-auto">{getMessage(avg)}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Questions',    value: scores.length, icon: '📝' },
          { label: 'Best Score',   value: best,          icon: '⭐' },
          { label: 'Lowest Score', value: worst,         icon: '📉' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Per-Question Breakdown */}
      <div className="card space-y-3">
        <h3 className="font-semibold text-sm text-gray-400">Question Breakdown</h3>
        {scores.map((s, i) => {
          const c = s >= 80 ? '#10b981' : s >= 60 ? '#fbbf24' : '#f87171'
          return (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-6">Q{i + 1}</span>
              <div className="flex-1 h-2 rounded-full overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${s}%`, background: c }} />
              </div>
              <span className="text-sm font-bold w-8 text-right" style={{ color: c }}>{s}</span>
            </div>
          )
        })}
      </div>

      <button onClick={onReset}
        className="btn-primary w-full flex items-center justify-center gap-2 py-4">
        <RotateCcw size={16} /> Start New Interview
      </button>
    </div>
  )
}