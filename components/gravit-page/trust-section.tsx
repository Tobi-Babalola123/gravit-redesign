'use client'

export function TrustSection() {
  return (
    <section className="py-16 px-6 border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-400">Backed by leading innovators</div>
            <div className="text-slate-300">Building the future of verifiable AI.</div>
          </div>

          {/* Column 2 */}
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Seed Funding</div>
            <div className="text-3xl font-bold text-white">$12M+</div>
            <div className="text-sm text-slate-400">Total Raised</div>
          </div>

          {/* Column 3 */}
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Latest Round</div>
            <div className="text-3xl font-bold text-white">CHF 5M</div>
            <div className="text-sm text-slate-400">May 2026</div>
          </div>

          {/* Column 4 */}
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Built in Switzerland</div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇨🇭</span>
              <div>
                <div className="text-sm font-semibold text-white">CH</div>
                <div className="text-xs text-slate-400">Privacy-centric infrastructure</div>
              </div>
            </div>
          </div>

          {/* Column 5 - Open Source Ecosystem */}
          <div className="space-y-2 md:col-span-2 lg:col-span-1">
            <div className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Open Source Ecosystem</div>
            <div className="flex items-center gap-3">
              {/* Avatar stack */}
              <div className="flex items-center -space-x-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 border-2 border-slate-950 flex items-center justify-center text-xs font-bold text-white">
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm text-slate-400">+120</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
