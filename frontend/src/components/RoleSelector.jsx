import { useEffect, useState } from 'react'
import { getRoles } from '../services/api'
import { Loader2 } from 'lucide-react'

const LEVELS = [
  { id: 'junior', label: '🌱 Junior', desc: '0–2 yrs' },
  { id: 'mid',    label: '🔥 Mid',    desc: '2–5 yrs' },
  { id: 'senior', label: '⭐ Senior',  desc: '5+ yrs'  },
]
const COUNTS = [3, 5, 7]

export default function RoleSelector({ onStart }) {
  const [roles,    setRoles]    = useState([])
  const [role,     setRole]     = useState(null)
  const [level,    setLevel]    = useState('mid')
  const [count,    setCount]    = useState(5)
  const [loading,  setLoading]  = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error,    setError]    = useState('')

  useEffect(() => {
    getRoles()
      .then(setRoles)
      .catch(() => setError('Failed to load roles. Is the backend running?'))
      .finally(() => setFetching(false))
  }, [])

  const handleStart = () => {
    if (!role) return
    setLoading(true)
    onStart({ role: role.label, level, count })
  }

  if (fetching) return (
    <div className="flex justify-center py-20">
      <Loader2 className="animate-spin" style={{ color: '#10b981' }} size={36} />
    </div>
  )

  if (error) return (
    <div className="card text-center py-10" style={{ borderColor: 'rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.05)' }}>
      <p className="text-xl mb-2" style={{ color: '#f87171' }}>⚠️ Connection Error</p>
      <p className="text-sm text-gray-400">{error}</p>
    </div>
  )

  return (
    <div className="space-y-8 animate-fade-in">

      {/* Hero */}
      <div className="text-center space-y-3 py-4">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          Practice Your{' '}
          <span className="text-gradient">Dream Interview</span>
        </h1>
        <p className="text-gray-400 max-w-md mx-auto">
          AI-generated questions tailored to your role. Get instant scored feedback with improvement tips.
        </p>
      </div>

      {/* Role Grid */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
          1. Select Your Role
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {roles.map(r => (
            <button key={r.id} onClick={() => setRole(r)}
              className={`card-hover text-left ${role?.id === r.id ? 'card-selected' : ''}`}>
              <div className="text-3xl mb-2">{r.icon}</div>
              <div className="text-sm font-semibold text-gray-200 leading-tight">{r.label}</div>
              {role?.id === r.id && (
                <div className="mt-1 text-xs font-semibold" style={{ color: '#34d399' }}>✓ Selected</div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Level */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
          2. Experience Level
        </label>
        <div className="flex gap-3">
          {LEVELS.map(l => (
            <button key={l.id} onClick={() => setLevel(l.id)}
              className={`flex-1 card-hover text-center ${level === l.id ? 'card-selected' : ''}`}>
              <div className="font-semibold text-gray-200">{l.label}</div>
              <div className="text-xs text-gray-500 mt-1">{l.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">
          3. Number of Questions
        </label>
        <div className="flex gap-3">
          {COUNTS.map(c => (
            <button key={c} onClick={() => setCount(c)}
              className={`flex-1 card-hover text-center ${count === c ? 'card-selected' : ''}`}>
              <div className="text-2xl font-bold text-white">{c}</div>
              <div className="text-xs text-gray-500 mt-1">questions</div>
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <button onClick={handleStart} disabled={!role || loading}
        className="btn-primary w-full py-4 text-base">
        {loading
          ? <span className="flex items-center justify-center gap-2">
              <Loader2 className="animate-spin" size={18} />
              Generating Questions...
            </span>
          : `Start ${role ? role.label : ''} Interview →`
        }
      </button>
    </div>
  )
}