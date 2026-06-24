import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4" style={{ background: 'rgba(0,0,16,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(99,179,237,0.2)' }}>
      <div className="flex items-center gap-2">
        <span className="text-2xl">🚀</span>
        <span className="text-xl font-bold tracking-widest" style={{ color: '#63b3ed', textShadow: '0 0 10px rgba(99,179,237,0.6)' }}>ROCKET SHIP</span>
      </div>
      <div className="flex gap-6">
        {[
          { to: '/', label: 'Home' },
          { to: '/launch', label: 'Launch' },
          { to: '/galaxy', label: 'Galaxy' },
        ].map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) =>
              `text-sm font-semibold tracking-wider transition-all duration-300 px-3 py-1 rounded ${
                isActive
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`
            }
            style={({ isActive }) => isActive ? { color: '#63b3ed', textShadow: '0 0 8px rgba(99,179,237,0.8)', borderBottom: '2px solid #63b3ed' } : {}}
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}