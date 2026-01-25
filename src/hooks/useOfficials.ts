import { useState, useEffect, useMemo } from 'react'
import type { Official } from '../types'
import officialsData from '../data/officials.json'

interface UseOfficialsOptions {
  state?: string | null
}

export function useOfficials(options: UseOfficialsOptions = {}) {
  const { state } = options
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading for smoother UX
    const timer = setTimeout(() => setIsLoading(false), 100)
    return () => clearTimeout(timer)
  }, [])

  const officials = useMemo(() => {
    if (!state) return []
    return officialsData.officials.filter(
      (official: Official) => official.state === state
    )
  }, [state])

  const allOfficials = useMemo(() => {
    return officialsData.officials as Official[]
  }, [])

  return {
    officials,
    allOfficials,
    isLoading,
    lastUpdated: officialsData.lastUpdated,
  }
}

export function getOfficialById(id: string): Official | undefined {
  return officialsData.officials.find((o: Official) => o.id === id)
}
