import { useEffect, useRef } from 'react'
import StarField from '@/components/StarField'
import RocketSVG from '@/components/RocketSVG'
import StatCard from '@/components/StatCard'
import { useLaunch } from '@/hooks/useLaunch'

export default function LaunchPage() {
  const { phase, stats, startLaunch, reset } = useLaunch()
  const smokeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (phase === 'launching' && smokeRef.current) {
      for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div')
        particle.className = 'smoke-particle'
        particle.style.cssText = `
          position: absolute;
          width: ${Math.random() * 20 + 10}px;
          height: ${Math.random() * 20 + 10}px;
          border-radius: 50%;
          background: rgba(200,200,200,0.4);
          left: ${45 + (Math.random() - 0.5) * 20}%;
          bottom: 0;
        `
        smokeRef.current.appendChild(particle)
        setTimeout(() => particle.remove(), 1000)
      }
    }
  }, [phase])

  const rocketClass = phase === 'launching' ? 'launching' : phase === 'idle' ? 'rocket-float' : ''

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-10">
      <StarField count={180} />

      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute rounded-full" style={{ width: 400, height: 400, bottom: '0', left: '50%', transform: 'translateX(-50%)', background: 'radial-gradient(circle, rgba(246,173,85,0.2) 0%, transparent 70%)', filter: 'blur(30px)' }} />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
        <h1 className="text-4xl font-black tracking-widest mb-2 text-center" style={{ color: '#f6ad55', textShadow: '0 0 20px rgba(246,173,85,0.5)' }}>
          LAUNCH CONTROL
        </h1>
        <p className="text-gray-400 text-sm tracking-widest mb-8">MISSION: ORBIT INSERTION</p>

        {/* Phase banner */}
        <div className="mb-6 px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase"
          style={{
            background: phase === 'orbit' ? 'rgba(72,187,120,0.2)' : phase === 'launching' ? 'rgba(252,129,129,0.2)' : phase === 'countdown' ? 'rgba(246,173,85,0.2)' : 'rgba(99,179,237,0.2)',
            border: `1px solid ${phase === 'orbit' ? '#48bb78' : phase === 'launching' ? '#fc8181' : phase === 'countdown' ? '#f6ad55' : '#63b3ed'}`,
            color: phase === 'orbit' ? '#48bb78' : phase === 'launching' ? '#fc8181' : phase === 'countdown' ? '#f6ad55' : '#63b3ed',
          }}
        >
          {phase === 'idle' && '⏸ STANDBY — READY FOR LAUNCH'}
          {phase === 'countdown' && `⏳ T-MINUS ${stats.countdown} SECONDS`}
          {phase === 'launching' && '🔥 ENGINES IGNITED — LIFTOFF!'}
          {phase === 'orbit' && '🛸 ORBIT ACHIEVED — MISSION SUCCESS!'}
        </div>

        {/* Rocket display */}
        <div ref={smokeRef} className="relative flex justify-center items-end" style={{ height: 300, width: '100%' }}>
          <div className={rocketClass} style={{ position: 'relative', transformOrigin: 'bottom center' }}>
            <RocketSVG size={80} showFlame={phase === 'launching' || phase === 'countdown' || phase === 'orbit'} />
          </div>

          {/* Launch pad */}
          {phase !== 'launching' && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2" style={{ width: 160, height: 18, background: 'linear-gradient(to right, #4a5568, #718096, #4a5568)', borderRadius: 4 }} />
          )}
        </div>

        {/* Countdown big display */}
        {phase === 'countdown' && (
          <div className="my-4 text-8xl font-black tabular-nums" style={{ color: '#fc8181', textShadow: '0 0 30px rgba(252,129,129,0.8)', animation: 'counter 0.3s ease-in-out' }}>
            {stats.countdown}
          </div>
        )}

        {/* Stats grid */}
        {(phase === 'launching' || phase === 'orbit') && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full mt-4 mb-6">
            <StatCard label="ALTITUDE" value={stats.altitude.toLocaleString()} unit="km" icon="📡" color="#63b3ed" />
            <StatCard label="SPEED" value={stats.speed.toLocaleString()} unit="km/h" icon="⚡" color="#f6ad55" />
            <StatCard label="FUEL" value={stats.fuel} unit="%" icon="🔋" color={stats.fuel > 30 ? '#48bb78' : '#fc8181'} />
          </div>
        )}

        {/* Control buttons */}
        <div className="flex gap-4 mt-4">
          {phase === 'idle' && (
            <button
              onClick={startLaunch}
              className="px-10 py-4 rounded-full font-black text-xl tracking-widest transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #fc8181, #f6ad55)', color: '#000', boxShadow: '0 0 40px rgba(252,129,129,0.6)' }}
            >
              🚀 IGNITE ENGINES
            </button>
          )}
          {(phase === 'orbit' || phase === 'countdown') && (
            <button
              onClick={reset}
              className="px-8 py-3 rounded-full font-bold text-lg tracking-wider transition-all duration-300 hover:scale-105"
              style={{ background: 'transparent', color: '#fc8181', border: '2px solid #fc8181' }}
            >
              🔄 RESET MISSION
            </button>
          )}
        </div>

        {/* Mission checklist */}
        <div className="mt-10 w-full max-w-md">
          <h3 className="text-xs tracking-widest text-gray-500 mb-3 uppercase">Mission Checklist</h3>
          <div className="flex flex-col gap-2">
            {[
              { label: 'Pre-launch systems check', done: true },
              { label: 'Fuel tanks pressurized', done: true },
              { label: 'Navigation systems online', done: true },
              { label: 'Countdown initiated', done: phase !== 'idle' },
              { label: 'Engines ignited', done: phase === 'launching' || phase === 'orbit' },
              { label: 'Orbit insertion complete', done: phase === 'orbit' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3 text-sm">
                <span style={{ color: item.done ? '#48bb78' : '#4a5568' }}>
                  {item.done ? '✅' : '⬜'}
                </span>
                <span style={{ color: item.done ? '#e2e8f0' : '#718096', textDecoration: item.done ? 'none' : 'none' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}