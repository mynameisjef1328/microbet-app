import { useState, useEffect } from 'react'
import { getDeviceId } from '../utils/deviceId'

export function useDeviceId() {
  const [deviceId, setDeviceId] = useState<string>('')

  useEffect(() => {
    setDeviceId(getDeviceId())
  }, [])

  return deviceId
}
