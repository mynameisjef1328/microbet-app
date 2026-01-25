import { useState, useEffect, useCallback } from 'react'
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  Timestamp,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase'
import { useDeviceId } from './useDeviceId'
import type { OutreachLog } from '../types'

const COLLECTION_NAME = 'outreachLogs'
const LOCAL_STORAGE_KEY = 'civic_pressure_logs'

// Local storage fallback for when Firebase is not configured
function getLocalLogs(): OutreachLog[] {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function setLocalLogs(logs: OutreachLog[]): void {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(logs))
}

export function useOutreachLogs() {
  const deviceId = useDeviceId()
  const [logs, setLogs] = useState<OutreachLog[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load logs
  useEffect(() => {
    if (!deviceId) return

    // Use local storage if Firebase is not configured
    if (!isFirebaseConfigured || !db) {
      const localLogs = getLocalLogs().filter(log => log.deviceId === deviceId)
      setLogs(localLogs.sort((a, b) => b.timestamp - a.timestamp))
      setIsLoading(false)
      return
    }

    // Use Firestore
    const logsRef = collection(db, COLLECTION_NAME)
    const q = query(
      logsRef,
      where('deviceId', '==', deviceId),
      orderBy('timestamp', 'desc')
    )

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const loadedLogs: OutreachLog[] = []
        snapshot.forEach((doc) => {
          const data = doc.data()
          loadedLogs.push({
            id: doc.id,
            deviceId: data.deviceId,
            officialId: data.officialId,
            officialName: data.officialName,
            office: data.office,
            method: data.method,
            outcome: data.outcome,
            timestamp: data.timestamp instanceof Timestamp
              ? data.timestamp.toMillis()
              : data.timestamp,
            notes: data.notes || '',
          })
        })
        setLogs(loadedLogs)
        setIsLoading(false)
        setError(null)
      },
      (err) => {
        console.error('Error loading logs:', err)
        setError('Failed to load outreach logs')
        setIsLoading(false)

        // Fallback to local storage on error
        const localLogs = getLocalLogs().filter(log => log.deviceId === deviceId)
        setLogs(localLogs.sort((a, b) => b.timestamp - a.timestamp))
      }
    )

    return () => unsubscribe()
  }, [deviceId])

  // Add a new log
  const addLog = useCallback(async (
    logData: Omit<OutreachLog, 'id' | 'deviceId'>
  ): Promise<boolean> => {
    if (!deviceId) return false

    const newLog: OutreachLog = {
      ...logData,
      deviceId,
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    }

    // Use local storage if Firebase is not configured
    if (!isFirebaseConfigured || !db) {
      const localLogs = getLocalLogs()
      localLogs.unshift(newLog)
      setLocalLogs(localLogs)
      setLogs(prev => [newLog, ...prev])
      return true
    }

    // Use Firestore
    try {
      await addDoc(collection(db, COLLECTION_NAME), {
        deviceId,
        officialId: logData.officialId,
        officialName: logData.officialName,
        office: logData.office,
        method: logData.method,
        outcome: logData.outcome,
        timestamp: logData.timestamp,
        notes: (logData.notes || '').slice(0, 500), // Limit notes length
      })
      return true
    } catch (err) {
      console.error('Error adding log:', err)
      setError('Failed to save log')

      // Fallback to local storage
      const localLogs = getLocalLogs()
      localLogs.unshift(newLog)
      setLocalLogs(localLogs)
      setLogs(prev => [newLog, ...prev])
      return true
    }
  }, [deviceId])

  // Delete a log
  const deleteLog = useCallback(async (logId: string): Promise<boolean> => {
    // Handle local storage logs
    if (logId.startsWith('local-') || !isFirebaseConfigured || !db) {
      const localLogs = getLocalLogs().filter(log => log.id !== logId)
      setLocalLogs(localLogs)
      setLogs(prev => prev.filter(log => log.id !== logId))
      return true
    }

    // Handle Firestore logs
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, logId))
      return true
    } catch (err) {
      console.error('Error deleting log:', err)
      setError('Failed to delete log')
      return false
    }
  }, [])

  return {
    logs,
    isLoading,
    error,
    addLog,
    deleteLog,
  }
}
