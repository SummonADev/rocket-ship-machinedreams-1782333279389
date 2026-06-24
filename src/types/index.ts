export interface Star {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

export interface Planet {
  id: number
  name: string
  color: string
  size: number
  orbitDuration: number
  emoji: string
  description: string
  distanceFromSun: string
  diameter: string
}

export interface LaunchStats {
  altitude: number
  speed: number
  fuel: number
  countdown: number
}

export type LaunchPhase = 'idle' | 'countdown' | 'launching' | 'orbit'