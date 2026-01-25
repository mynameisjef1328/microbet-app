import { useMemo } from 'react'
import type { Script } from '../types'
import scriptsData from '../data/scripts.json'

export function useScripts() {
  const scripts = useMemo(() => {
    return scriptsData.scripts as Script[]
  }, [])

  return { scripts }
}

export function getScriptById(id: string): Script | undefined {
  return scriptsData.scripts.find((s: Script) => s.id === id)
}
