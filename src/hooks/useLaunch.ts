import { useState, useRef, useCallback } from 'react'
import type { LaunchPhase, LaunchStats } from '@/types'

export function useLaunch() {
  const [phase, setPhase] = useState<LaunchPhase>('idle')
  const [stats, setStats] = useState<LaunchStats>({ altitude: 0, speed: 0, fuel: 100, countdown: 10 })
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const statsIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearAll = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (statsIntervalRef.current) clearInterval(statsIntervalRef.current)
  }, [])

  const startLaunch = useCallback(() => {
    if (phase !== 'idle') return
    clearAll()
    setStats({ altitude: 0, speed: 0, fuel: 100, countdown: 10 })
    setPhase('countdown')

    let count = 10
    intervalRef.current = setInterval(() => {
      count--
      setStats(prev => ({ ...prev, countdown: count }))
      if (count <= 0) {
        clearInterval(intervalRef.current!)
        setPhase('launching')
        startStats()
        setTimeout(() => {
          setPhase('orbit')
        }, 3000)
      }
    }, 1000)
  }, [phase, clearAll])

  const startStats = () => {
    let alt = 0
    let spd = 0
    let fuel = 100
    statsIntervalRef.current = setInterval(() => {
      alt = Math.min(alt + Math.random() * 15 + 5, 9999)
      spd = Math.min(spd + Math.random() * 200 + 100, 28000)
      fuel = Math.max(fuel - Math.random() * 2 - 0.5, 0)
      setStats(prev => ({ ...prev, altitude: Math.round(alt), speed: Math.round(spd), fuel: Math.round(fuel * 10) / 10 }))
      if (alt >= 9999) clearInterval(statsIntervalRef.current!)
    }, 200)
  }

  const reset = useCallback(() => {
    clearAll()
    setPhase('idle')
    setStats({ altitude: 0, speed: 0, fuel: 100, countdown: 10 })
  }, [clearAll])

  return { phase, stats, startLaunch, reset }
}