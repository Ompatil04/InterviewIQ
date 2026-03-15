const GRADE = {
    A: { color: '#34d399', border: 'rgba(52,211,153,0.4)',  bg: 'rgba(52,211,153,0.1)'  },
    B: { color: '#2dd4bf', border: 'rgba(45,212,191,0.4)',  bg: 'rgba(45,212,191,0.1)'  },
    C: { color: '#fbbf24', border: 'rgba(251,191,36,0.4)',  bg: 'rgba(251,191,36,0.1)'  },
    D: { color: '#fb923c', border: 'rgba(251,146,60,0.4)',  bg: 'rgba(251,146,60,0.1)'  },
    F: { color: '#f87171', border: 'rgba(248,113,113,0.4)', bg: 'rgba(248,113,113,0.1)' },
  }
  
  export default function ScoreBadge({ score, grade }) {
    const g = GRADE[grade] ?? GRADE.C
    return (
      <div className="flex items-center gap-3 rounded-xl px-4 py-2"
        style={{ color: g.color, border: `1px solid ${g.border}`, background: g.bg }}>
        <div className="text-3xl font-black leading-none">{score}</div>
        <div className="leading-none">
          <div className="text-[10px] text-gray-500 mb-0.5">Score</div>
          <div className="text-2xl font-bold">{grade}</div>
        </div>
      </div>
    )
  }