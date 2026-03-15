export default function ProgressBar({ current, total, scores }) {
    const pct = Math.round((current / total) * 100)
    return (
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Question <span className="text-white font-semibold">{current}</span> of {total}</span>
          <span>{pct}% complete</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #10b981, #14b8a6)' }} />
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => {
            const s = scores[i]
            return (
              <div key={i} className="h-1.5 flex-1 rounded-full transition-all duration-500"
                style={{
                  background: s === undefined ? 'rgba(255,255,255,0.06)'
                    : s >= 80 ? '#10b981'
                    : s >= 60 ? '#fbbf24'
                    : '#f87171'
                }} />
            )
          })}
        </div>
      </div>
    )
  }