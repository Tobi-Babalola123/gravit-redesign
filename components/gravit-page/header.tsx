'use client'

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-blue-400 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-blue-400 rounded-full" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-white text-sm tracking-tight">GRAVIT</span>
            <span className="text-xs text-slate-400">OPEN NETWORK</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">Why Gravit</a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">Architecture</a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">Developers</a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">Ecosystem</a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">Docs</a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">About</a>
        </nav>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <a href="#" className="text-slate-300 hover:text-white transition border border-slate-700 rounded-lg px-3 py-2 inline-flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.375 3.375 0 0 0-.975-2.438 3.75 3.75 0 0 1 .6-5.438c.405-.366.935-.545 1.456-.545a3.75 3.75 0 0 1 2.919 1.244M19 9v6m0 0v6m0-6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0"></path></svg>
            <span className="hidden sm:inline text-sm">GitHub</span>
          </a>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition">
            Explore Architecture
          </button>
        </div>
      </div>
    </header>
  )
}
