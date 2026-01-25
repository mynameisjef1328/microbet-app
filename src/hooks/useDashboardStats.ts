import { useMemo } from 'react'
import type { OutreachLog, DashboardStats, OutreachMethod } from '../types'

export function useDashboardStats(logs: OutreachLog[]): DashboardStats {
  return useMemo(() => {
    const now = Date.now()
    const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000
    const oneMonthAgo = now - 30 * 24 * 60 * 60 * 1000

    const totalActionsThisWeek = logs.filter(
      log => log.timestamp >= oneWeekAgo
    ).length

    const totalActionsThisMonth = logs.filter(
      log => log.timestamp >= oneMonthAgo
    ).length

    const actionsByOfficial: Record<string, number> = {}
    const actionsByMethod: Record<OutreachMethod, number> = {
      call: 0,
      email: 0,
      website_form: 0,
      meeting: 0,
    }

    let responsesReceived = 0

    logs.forEach(log => {
      // Count by official
      const officialKey = `${log.officialName} (${log.office})`
      actionsByOfficial[officialKey] = (actionsByOfficial[officialKey] || 0) + 1

      // Count by method
      actionsByMethod[log.method] = (actionsByMethod[log.method] || 0) + 1

      // Count responses
      if (log.outcome === 'got_reply' || log.outcome === 'spoke_to_official') {
        responsesReceived++
      }
    })

    return {
      totalActionsThisWeek,
      totalActionsThisMonth,
      actionsByOfficial,
      actionsByMethod,
      responsesReceived,
    }
  }, [logs])
}
