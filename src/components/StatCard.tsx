interface StatCardProps {
  label: string
  value: string | number
  unit: string
  icon: string
  color: string
}

export default function StatCard({ label, value, unit, icon, color }: StatCardProps) {
  return (
    <div
      className="rounded-xl p-4 flex flex-col gap-1 pulse-glow"
      style={{ background: 'rgba(0,0,40,0.8)', border: `1px solid ${color}44` }}
    >
      <div className="flex items-center gap-2 text-sm font-semibold tracking-wider" style={{ color }}>
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="text-3xl font-bold tabular-nums" style={{ color }}>
        {value}
        <span className="text-base font-normal ml-1 opacity-70">{unit}</span>
      </div>
    </div>
  )
}