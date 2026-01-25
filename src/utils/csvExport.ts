import type { OutreachLog } from '../types'

/**
 * Converts outreach logs to CSV format
 */
export function logsToCSV(logs: OutreachLog[]): string {
  const headers = [
    'Date',
    'Time',
    'Official Name',
    'Office',
    'Method',
    'Outcome',
    'Notes'
  ]

  const rows = logs.map(log => {
    const date = new Date(log.timestamp)
    return [
      date.toLocaleDateString(),
      date.toLocaleTimeString(),
      escapeCSV(log.officialName),
      escapeCSV(log.office),
      formatMethod(log.method),
      formatOutcome(log.outcome),
      escapeCSV(log.notes || '')
    ]
  })

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n')

  return csvContent
}

/**
 * Escapes a value for CSV format
 */
function escapeCSV(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

/**
 * Formats method for display
 */
function formatMethod(method: string): string {
  const methods: Record<string, string> = {
    call: 'Phone Call',
    email: 'Email',
    website_form: 'Website Form',
    meeting: 'Meeting'
  }
  return methods[method] || method
}

/**
 * Formats outcome for display
 */
function formatOutcome(outcome: string): string {
  const outcomes: Record<string, string> = {
    left_voicemail: 'Left Voicemail',
    spoke_to_staff: 'Spoke to Staff',
    spoke_to_official: 'Spoke to Official',
    no_answer: 'No Answer',
    sent_email: 'Sent Email',
    got_reply: 'Got Reply',
    submitted_form: 'Submitted Form',
    attended_meeting: 'Attended Meeting',
    other: 'Other'
  }
  return outcomes[outcome] || outcome
}

/**
 * Downloads data as a CSV file
 */
export function downloadCSV(data: string, filename: string): void {
  const blob = new Blob([data], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)

  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}
