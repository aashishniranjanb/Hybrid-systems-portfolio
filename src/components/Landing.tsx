"use client";

export default function Landing() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      {/* SYSTEM IDENTITY PANEL */}
      <div className="max-w-7xl w-full relative">

        {/* Main Glass Panel - Industrial Structure */}
        <div className="relative bg-white/[0.03] backdrop-blur-2xl 
                        border border-white/[0.08] 
                        shadow-[0_8px_32px_rgba(0,0,0,0.4)]">

          {/* Technical Grid Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.01) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.01) 1px, transparent 1px)
              `,
              backgroundSize: '32px 32px'
            }}
          />

          {/* Content Grid */}
          <div className="relative grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-0">

            {/* LEFT: Photo Frame */}
            <div className="p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/[0.06] relative">

              {/* Animated Corner Brackets */}
              <div className="absolute top-8 left-8 w-6 h-6 border-l-2 border-t-2 border-blue-400/60 animate-electricGlow"></div>
              <div className="absolute top-8 right-8 w-6 h-6 border-r-2 border-t-2 border-blue-400/60 animate-electricGlow"></div>
              <div className="absolute bottom-8 left-8 w-6 h-6 border-l-2 border-b-2 border-blue-400/60 animate-electricGlow"></div>
              <div className="absolute bottom-8 right-8 w-6 h-6 border-r-2 border-b-2 border-blue-400/60 animate-electricGlow"></div>

              {/* Circuit Pulse Lines */}
              <div className="absolute top-8 left-14 w-12 h-[2px] bg-gradient-to-r from-blue-400/60 to-transparent animate-circuitPulse"></div>
              <div className="absolute top-8 right-14 w-12 h-[2px] bg-gradient-to-l from-blue-400/60 to-transparent animate-circuitPulse" style={{ animationDelay: '0.3s' }}></div>

              {/* Photo Placeholder with Electric Border */}
              <div className="relative aspect-square bg-gradient-to-br from-slate-800/40 to-slate-900/60 
                              border border-blue-400/30 animate-electricBorder
                              shadow-[0_0_30px_rgba(96,165,250,0.1)]">

                {/* Inner Glow */}
                <div className="absolute inset-[1px] 
                                bg-gradient-to-br from-blue-500/[0.03] via-violet-500/[0.02] to-transparent
                                flex items-center justify-center">

                  <span className="text-slate-600 text-xs font-mono tracking-wider">
                    [ IDENTITY_FRAME ]
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT: System Identity Data */}
            <div className="p-12 flex flex-col justify-center relative">

              {/* System State Indicator */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 
                                shadow-[0_0_8px_rgba(52,211,153,0.6)]
                                animate-pulse"></div>
                <span className="text-[10px] font-mono tracking-[0.15em] 
                                 text-slate-500 uppercase">
                  SYSTEM ONLINE
                </span>
              </div>

              {/* Name - Etched Heavy with Neon */}
              <h1 className="text-7xl lg:text-8xl font-bold tracking-[-0.02em] 
                             text-slate-100 mb-2
                             leading-[0.9]
                             hover:text-blue-400 transition-colors duration-500">
                AASHISH
              </h1>

              {/* Energized System State */}
              <h2 className="text-2xl lg:text-3xl font-semibold mb-8 tracking-wide
                             bg-gradient-to-r from-blue-400 via-blue-500 to-blue-400
                             bg-[length:200%_auto] bg-clip-text text-transparent
                             animate-gradient
                             [text-shadow:0_0_20px_rgba(96,165,250,0.15)]">
                HYBRID SYSTEMS ENGINEER
              </h2>

              {/* Separation Line */}
              <div className="h-[1px] bg-gradient-to-r from-slate-700/50 via-slate-600/30 to-transparent mb-6 w-3/4"></div>

              {/* System Description */}
              <p className="text-sm text-slate-400 mb-8 max-w-md leading-relaxed">
                Electronics engineer specializing in systems that span hardware,
                firmware, and intelligence—from sensor-level constraints to
                architecture-driven software interfaces.
              </p>

              {/* Technical Specs Summary */}
              <div className="grid grid-cols-3 gap-4 mb-10 max-w-xl">
                <div className="bg-white/[0.02] border border-white/[0.06] p-3">
                  <div className="text-[10px] font-mono text-slate-600 mb-1 tracking-wider">CORE</div>
                  <div className="text-xs text-slate-300">Electronics</div>
                </div>
                <div className="bg-white/[0.02] border border-white/[0.06] p-3">
                  <div className="text-[10px] font-mono text-slate-600 mb-1 tracking-wider">DOMAIN</div>
                  <div className="text-xs text-slate-300">Embedded + AI</div>
                </div>
                <div className="bg-white/[0.02] border border-white/[0.06] p-3">
                  <div className="text-[10px] font-mono text-slate-600 mb-1 tracking-wider">FOCUS</div>
                  <div className="text-xs text-slate-300">Systems</div>
                </div>
              </div>

              {/* Control Interface Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    const element = document.getElementById('architecture');
                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="px-6 py-3 text-xs font-mono tracking-wider
                                   bg-blue-500/[0.08] border border-blue-400/30
                                   text-blue-300 
                                   hover:bg-blue-500/[0.15] hover:border-blue-400/50 hover:scale-105
                                   transition-all duration-300
                                   shadow-[0_0_16px_rgba(59,130,246,0.1)]
                                   hover:shadow-[0_0_24px_rgba(59,130,246,0.2)]
                                   uppercase cursor-pointer">
                  › View Systems
                </button>

                <button
                  onClick={() => {
                    const element = document.getElementById('contact');
                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="px-6 py-3 text-xs font-mono tracking-wider
                                   border border-slate-700/50
                                   text-slate-400
                                   hover:border-slate-600/80 hover:text-slate-300 hover:scale-105
                                   transition-all duration-300
                                   uppercase cursor-pointer">
                  › Specifications
                </button>
              </div>

            </div>

          </div>

          {/* Bottom Technical Border */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"></div>
        </div>

        {/* External Status Bar */}
        <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-slate-700 tracking-wider px-1">
          <span>SYS_ID: PORTFOLIO_v2.0</span>
          <span className="flex items-center gap-2">
            <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
            OPERATIONAL
          </span>
        </div>

      </div>
    </section>
  );
}
