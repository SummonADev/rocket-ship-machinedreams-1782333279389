import { useMemo } from 'react'
import type { Star } from '@/types'

export function useStars(count: number): Star[] {
  return useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      duration: Math.random() * 3 + 1.5,
      delay: Math.random() * 4,
    }))
  }, [count])
}