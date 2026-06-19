'use client'

import { Shield, AlertTriangle, Lock, AlertCircle } from 'lucide-react'

export function Challenge() {
  const challenges = [
    {
      icon: Shield,
      title: 'No Provenance',
      description: 'AI outputs lack traceable origin and context.',
    },
    {
      icon: AlertTriangle,
      title: 'Opaque Reasoning',
      description: 'Decision pathways are hidden and un-auditable.',
    },
    {
      icon: Lock,
      title: 'Unverifiable',
      description: 'No way to cryptographically verify AI knowledge.',
    },
    {
      icon: AlertCircle,
      title: 'Lack of Trust',
      description: 'Enterprises can\'t rely on black-box AI systems.',
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="text-xs uppercase tracking-widest font-semibold text-blue-400 mb-4">The Challenge</div>
          <h2 className="text-4xl font-bold text-white mb-6">Today's AI systems are powerful, but hard to trust.</h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Outputs lack provenance. Reasoning is opaque. Verification is impossible.<br />
            Gravit solves this by making every step of AI reasoning verifiable and auditable.
          </p>
        </div>

        {/* Challenge Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((challenge, idx) => {
            const Icon = challenge.icon
            return (
              <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 hover:border-slate-700 transition">
                <div className="mb-4">
                  <Icon size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{challenge.title}</h3>
                <p className="text-slate-400 text-sm">{challenge.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
