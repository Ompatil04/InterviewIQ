import { useEffect, useState } from 'react'
import { generateQuestions, evaluateAnswer } from '../services/api'
import QuestionCard  from './QuestionCard'
import ProgressBar   from './ProgressBar'
import FeedbackCard  from './FeedbackCard'
import AnswerInput   from './AnswerInput'
import ResultsScreen     from './ResultsScreen'
import { Loader2 } from 'lucide-react'

export default function InterviewSession({ session, onReset }) {
  const [questions, setQuestions] = useState([])
  const [idx,       setIdx]       = useState(0)
  const [answer,    setAnswer]    = useState('')
  const [feedback,  setFeedback]  = useState(null)
  const [scores,    setScores]    = useState([])
  const [phase,     setPhase]     = useState('loading')
  const [error,     setError]     = useState('')

  useEffect(() => {
    generateQuestions(session.role, session.level, session.count)
      .then(d => { setQuestions(d.questions); setPhase('answering') })
      .catch(e => { setError(e.message); setPhase('error') })
  }, [session])

  const handleSubmit = async () => {
    if (!answer.trim()) return
    setPhase('evaluating')
    try {
      const fb = await evaluateAnswer(session.role, questions[idx].text, answer)
      setFeedback(fb)
      setScores(s => [...s, fb.score])
      setPhase('feedback')
    } catch (e) {
      setError(e.message)
      setPhase('error')
    }
  }

  const handleNext = () => {
    if (idx + 1 >= questions.length) { setPhase('done'); return }
    setIdx(i => i + 1)
    setAnswer('')
    setFeedback(null)
    setPhase('answering')
  }

  if (phase === 'loading') return (
    <div className="text-center py-24 space-y-4">
      <Loader2 className="animate-spin mx-auto" style={{ color: '#10b981' }} size={40} />
      <p className="text-gray-400">Generating your {session.role} interview questions...</p>
      <p className="text-xs text-gray-600">Free models can take up to 60 seconds</p>
    </div>
  )

  if (phase === 'error') return (
    <div className="card text-center space-y-4 py-12"
      style={{ borderColor: 'rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.05)' }}>
      <p className="text-4xl">⚠️</p>
      <p className="font-semibold" style={{ color: '#f87171' }}>Something went wrong</p>
      <p className="text-sm text-gray-400">{error}</p>
      <button onClick={onReset} className="btn-ghost">← Back to Home</button>
    </div>
  )

  if (phase === 'done') return (
    <ResultsScreen scores={scores} questions={questions} onReset={onReset} />
  )

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <button onClick={onReset}
          className="text-xs text-gray-500 hover:text-gray-300 transition">
          ← Exit Interview
        </button>
        <span className="text-xs text-gray-500">{session.role} · {session.level}</span>
      </div>

      <ProgressBar current={idx + 1} total={questions.length} scores={scores} />

      {questions[idx] && (
        <QuestionCard
          question={questions[idx]}
          index={idx + 1}
          total={questions.length}
          role={session.role}
        />
      )}

      {phase === 'answering' && (
        <AnswerInput value={answer} onChange={setAnswer} onSubmit={handleSubmit} loading={false} />
      )}

      {phase === 'evaluating' && (
        <div className="card text-center py-10 space-y-3">
          <Loader2 className="animate-spin mx-auto" style={{ color: '#10b981' }} size={32} />
          <p className="text-gray-400">Analyzing your answer with AI...</p>
        </div>
      )}

      {phase === 'feedback' && feedback && (
        <FeedbackCard feedback={feedback} onNext={handleNext} isLast={idx + 1 >= questions.length} />
      )}
    </div>
  )
}