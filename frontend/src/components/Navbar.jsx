export default function Navbar() {
    return (
      <nav style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }} className="sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center gap-3 max-w-5xl">
          <span className="text-2xl select-none">🎯</span>
          <span className="text-xl font-bold text-gradient">
            InterviewAI
          </span>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden sm:block text-xs text-gray-500 px-3 py-1 rounded-full"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              Powered by LLaMA
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{
                color: '#34d399',
                border: '1px solid rgba(16,185,129,0.3)',
                background: 'rgba(16,185,129,0.08)'
              }}>
              Free
            </span>
          </div>
        </div>
      </nav>
    )
  }