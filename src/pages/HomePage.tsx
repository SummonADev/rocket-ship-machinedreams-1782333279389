import { useNavigate } from 'react-router-dom'
import StarField from '@/components/StarField'
import RocketSVG from '@/components/RocketSVG'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <StarField count={200} />

      {/* Nebula background blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute rounded-full" style={{ width: 600, height: 600, top: '-10%', left: '-10%', background: 'radial-gradient(circle, rgba(88,28,135,0.25) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute rounded-full" style={{ width: 500, height: 500, bottom: '-5%', right: '-5%', background: 'radial-gradient(circle, rgba(30,58,138,0.3) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute rounded-full" style={{ width: 300, height: 300, top: '40%', left: '60%', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', filter: 'blur(30px)' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Animated rocket */}
        <div className="rocket-float mb-8">
          <RocketSVG size={100} showFlame={true} />
        </div>

        <h1 className="text-6xl font-black tracking-tight mb-4" style={{ background: 'linear-gradient(135deg, #63b3ed, #fc8181, #f6ad55)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🚀 ROCKET SHIP
        </h1>
        <p className="text-xl text-gray-300 max-w-lg mb-2">
          Blast through the cosmos. Explore the solar system. Launch into the unknown.
        </p>
        <p className="text-sm text-gray-500 mb-10 tracking-widest uppercase">Houston, we have liftoff.</p>

        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => navigate('/launch')}
            className="px-8 py-3 rounded-full font-bold text-lg tracking-wider transition-all duration-300 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #fc8181, #f6ad55)', color: '#000', boxShadow: '0 0 30px rgba(252,129,129,0.5)' }}
          >
            🔥 LAUNCH NOW
          </button>
          <button
            onClick={() => navigate('/galaxy')}
            className="px-8 py-3 rounded-full font-bold text-lg tracking-wider transition-all duration-300 hover:scale-105"
            style={{ background: 'transparent', color: '#63b3ed', border: '2px solid #63b3ed', boxShadow: '0 0 20px rgba(99,179,237,0.3)' }}
          >
            🌌 EXPLORE GALAXY
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-6 text-center">
          {[
            { value: '8', label: 'Planets', icon: '🪐' },
            { value: '∞', label: 'Stars', icon: '✨' },
            { value: '1', label: 'Rocket', icon: '🚀' },
          ].map(item => (
            <div key={item.label} className="flex flex-col items-center">
              <span className="text-3xl mb-1">{item.icon}</span>
              <span className="text-4xl font-black" style={{ color: '#63b3ed' }}>{item.value}</span>
              <span className="text-xs text-gray-400 tracking-widest uppercase mt-1">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs tracking-widest">
        <span>SCROLL TO EXPLORE</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent" />
      </div>
    </div>
  )
}