"use client";

import { ArrowRight, Code, Lock, Shield, CheckCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Background elements */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          {/* Left Column */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Label */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-blue-400 tracking-widest">
                EPISTEMUC INFRASTRUCTURE OF TRUST
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Trust every AI decision with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                verifiable intelligence.
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-400 leading-relaxed max-w-md">
              Gravit is a distributed infrastructure that preserves the origin,
              reasoning, and conditions of AI outputs so you can verify
              knowledge, not just data.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold px-8 py-3 rounded-lg flex items-center justify-center gap-2 transition transform hover:scale-105">
                Explore the Architecture
                <ArrowRight size={20} />
              </button>
              <button className="border border-slate-700 hover:border-slate-600 text-white font-semibold px-8 py-3 rounded-lg transition">
                Read Documentation
              </button>
            </div>

            {/* Feature Indicators */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="flex items-center gap-3">
                <Code size={20} className="text-purple-400" />
                <span className="text-sm text-slate-300">Open Source</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-purple-400">
                  <Shield size={20} />
                </div>
                <span className="text-sm text-slate-300">
                  Built for Developers
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-purple-400">
                  <Lock size={20} />
                </div>
                <span className="text-sm text-slate-300">
                  Privacy by Design
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-purple-400">
                  <CheckCircle size={20} />
                </div>
                <span className="text-sm text-slate-300">
                  Verifiable by Default
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - 3D Visualization */}
          <div className="flex items-center justify-center">
            <div className="relative w-full h-96 lg:h-full perspective">
              {/* Central vertical line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-blue-500 to-transparent transform -translate-x-1/2" />

              {/* Layer 1 - Top (Quantum) */}
              <div
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 animate-float"
                style={{ animation: "float 6s ease-in-out infinite" }}
              >
                <div className="relative">
                  {/* Diamond/plate shape with gradient */}
                  <div className="h-32 w-64 bg-gradient-to-br from-purple-500/30 to-purple-600/20 border border-purple-400/50 rounded-lg backdrop-blur-sm transform perspective-1000 rotate-x-12 shadow-2xl shadow-purple-500/20" />

                  {/* Grid pattern */}
                  <svg
                    className="absolute inset-0 w-full h-full opacity-40"
                    viewBox="0 0 256 128"
                  >
                    <defs>
                      <pattern
                        id="grid-1"
                        width="32"
                        height="32"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 32 0 L 0 0 0 32"
                          fill="none"
                          stroke="rgb(168, 85, 247)"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect width="256" height="128" fill="url(#grid-1)" />
                  </svg>
                </div>

                {/* Label */}
                <div className="mt-4 text-right">
                  <div className="text-xs font-semibold text-blue-400 uppercase tracking-wide">
                    TEMPORAL LAYER
                  </div>
                  <div className="text-lg font-bold text-white">
                    Gravit Quantum
                  </div>
                  <div className="text-xs text-slate-400">
                    Verification · Finality · Integrity
                  </div>
                </div>
              </div>

              {/* Layer 2 - Middle (Continuum) */}
              <div
                className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-72 animate-float-delayed"
                style={{
                  animation: "float-delayed 6s ease-in-out infinite 1s",
                }}
              >
                <div className="relative">
                  <div className="h-40 w-72 bg-gradient-to-br from-blue-500/30 to-blue-600/20 border border-blue-400/50 rounded-lg backdrop-blur-sm transform perspective-1000 rotate-x-12 shadow-2xl shadow-blue-500/30" />

                  <svg
                    className="absolute inset-0 w-full h-full opacity-40"
                    viewBox="0 0 288 160"
                  >
                    <defs>
                      <pattern
                        id="grid-2"
                        width="32"
                        height="32"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 32 0 L 0 0 0 32"
                          fill="none"
                          stroke="rgb(59, 130, 246)"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect width="288" height="160" fill="url(#grid-2)" />
                  </svg>
                </div>

                <div className="mt-4 text-right">
                  <div className="text-xs font-semibold text-blue-400 uppercase tracking-wide">
                    SEMANTIC LAYER
                  </div>
                  <div className="text-lg font-bold text-white">
                    Gravit Continuum
                  </div>
                  <div className="text-xs text-slate-400">
                    Coherence · Alignment · Meaning
                  </div>
                </div>
              </div>

              {/* Layer 3 - Bottom (Open Network) */}
              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-80 animate-float-delayed-2"
                style={{
                  animation: "float-delayed-2 6s ease-in-out infinite 2s",
                }}
              >
                <div className="relative">
                  <div className="h-48 w-80 bg-gradient-to-br from-cyan-500/30 to-blue-600/20 border border-cyan-400/50 rounded-lg backdrop-blur-sm transform perspective-1000 rotate-x-12 shadow-2xl shadow-cyan-500/40" />

                  <svg
                    className="absolute inset-0 w-full h-full opacity-40"
                    viewBox="0 0 320 192"
                  >
                    <defs>
                      <pattern
                        id="grid-3"
                        width="32"
                        height="32"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 32 0 L 0 0 0 32"
                          fill="none"
                          stroke="rgb(34, 211, 238)"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect width="320" height="192" fill="url(#grid-3)" />
                  </svg>
                </div>

                <div className="mt-4 text-right">
                  <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wide">
                    INFRASTRUCTURE LAYER
                  </div>
                  <div className="text-lg font-bold text-white">
                    Gravit Open Network
                  </div>
                  <div className="text-xs text-slate-400">
                    Connectivity · State · Transport
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
