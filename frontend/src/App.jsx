import { useState } from 'react'
import Navbar from './components/Navbar'
import RoleSelector from './components/RoleSelector'
import InterviewSession from './components/InterviewSession'

export default function App() {
  const [session, setSession] = useState(null)

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#111111' }}>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-3xl w-full">
        {!session
          ? <RoleSelector onStart={setSession} />
          : <InterviewSession session={session} onReset={() => setSession(null)} />
        }
      </main>
      <footer className="text-center py-4 text-xs text-gray-700"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        InterviewAI — Built with React + .NET + LLaMA
      </footer>
    </div>
  )
}