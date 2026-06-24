import { useState } from 'react'
import StarField from '@/components/StarField'
import { PLANETS } from '@/lib/planets'
import type { Planet } from '@/types'

export default function GalaxyPage() {
  const [selected, setSelected] = useState<Planet | null>(null)

  return (
    <div className="relative min-h-screen overflow-hidden pt-20 pb-10">
      <StarField count={250} />

      {/* Nebula blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute rounded-full" style={{ width: 700, height: 700, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(88,28,135,0.15) 0%, transparent 60%)', filter: 'blur(60px)' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black tracking-widest mb-2" style={{ color: '#63b3ed', textShadow: '0 0 20px rgba(99,179,237,0.5)' }}>🌌 THE GALAXY</h1>
          <p className="text-gray-400 text-sm tracking-widest">CLICK A PLANET TO EXPLORE</p>
        </div>

        {/* Solar system visual */}
        <div className="relative flex justify-center items-center mb-12" style={{ height: 320 }}>
          {/* Sun */}
          <div className="absolute z-10" style={{ width: 80, height: 80, borderRadius: '50%', background: 'radial-gradient(circle, #fff7aa, #f6ad55, #fc8181)', boxShadow: '0 0 60px rgba(246,173,85,0.8), 0 0 100px rgba(246,173,85,0.4)' }} />
          {/* Orbiting planets (first 5 for visual) */}
          {PLANETS.slice(0, 5).map((planet, i) => (
            <div
              key={planet.id}
              className="absolute"
              style={{
                width: (i + 1) * 80 * 2 + 80,
                height: (i + 1) * 80 * 2 + 80,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.06)',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
              }}
            >
              <div
                className="orbit-planet cursor-pointer hover:scale-125 transition-transform duration-200"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  marginTop: -(planet.size * 0.18),
                  marginLeft: -(planet.size * 0.18),
                  '--orbit-duration': `${planet.orbitDuration}s`,
                  width: planet.size * 0.35,
                  height: planet.size * 0.35,
                  borderRadius: '50%',
                  background: `radial-gradient(circle at 35% 35%, ${planet.color}ff, ${planet.color}88)`,
                  boxShadow: `0 0 12px ${planet.color}66`,
                } as React.CSSProperties}
                onClick={() => setSelected(planet)}
                title={planet.name}
              />
            </div>
          ))}
        </div>

        {/* Planet grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {PLANETS.map(planet => (
            <button
              key={planet.id}
              onClick={() => setSelected(planet)}
              className="rounded-xl p-4 flex flex-col items-center gap-2 transition-all duration-300 hover:scale-105"
              style={{
                background: selected?.id === planet.id ? `${planet.color}22` : 'rgba(0,0,40,0.6)',
                border: `1px solid ${selected?.id === planet.id ? planet.color : 'rgba(255,255,255,0.1)'}`,
                boxShadow: selected?.id === planet.id ? `0 0 20px ${planet.color}44` : 'none',
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  background: `radial-gradient(circle at 35% 35%, ${planet.color}ff, ${planet.color}66)`,
                  boxShadow: `0 0 16px ${planet.color}55`,
                }}
              />
              <span className="font-bold text-sm tracking-wide" style={{ color: planet.color }}>{planet.name}</span>
              <span className="text-xs text-gray-500">Planet {planet.id}</span>
            </button>
          ))}
        </div>

        {/* Planet detail panel */}
        {selected && (
          <div
            className="mt-8 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center"
            style={{ background: `linear-gradient(135deg, rgba(0,0,40,0.9), ${selected.color}11)`, border: `1px solid ${selected.color}44`, boxShadow: `0 0 40px ${selected.color}22` }}
          >
            <div
              style={{
                flexShrink: 0,
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: `radial-gradient(circle at 35% 35%, ${selected.color}ff, ${selected.color}55)`,
                boxShadow: `0 0 40px ${selected.color}77`,
              }}
            />
            <div className="flex-1">
              <h2 className="text-3xl font-black mb-1" style={{ color: selected.color }}>
                {selected.emoji} {selected.name}
              </h2>
              <p className="text-gray-300 mb-4">{selected.description}</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg px-4 py-2" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="text-xs text-gray-500 tracking-widest uppercase">Distance from Sun</div>
                  <div className="text-sm font-bold" style={{ color: selected.color }}>{selected.distanceFromSun}</div>
                </div>
                <div className="rounded-lg px-4 py-2" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="text-xs text-gray-500 tracking-widest uppercase">Diameter</div>
                  <div className="text-sm font-bold" style={{ color: selected.color }}>{selected.diameter}</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="text-gray-500 hover:text-white transition-colors text-xl"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </div>
  )
}