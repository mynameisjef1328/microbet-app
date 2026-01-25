export interface Official {
  id: string
  name: string
  office: string
  state: string
  party?: string
  phone?: string
  email?: string
  website?: string
  address?: string
  imageUrl?: string
}

export interface Script {
  id: string
  title: string
  description: string
  subjectLine: string
  callScript: string
  emailScript: string
  placeholders: string[]
}

export interface OutreachLog {
  id?: string
  deviceId: string
  officialId: string
  officialName: string
  office: string
  method: OutreachMethod
  outcome: OutreachOutcome
  timestamp: number
  notes: string
}

export type OutreachMethod = 'call' | 'email' | 'website_form' | 'meeting'

export type OutreachOutcome =
  | 'left_voicemail'
  | 'spoke_to_staff'
  | 'spoke_to_official'
  | 'no_answer'
  | 'sent_email'
  | 'got_reply'
  | 'submitted_form'
  | 'attended_meeting'
  | 'other'

export interface PlaceholderValues {
  NAME?: string
  CITY?: string
  STATE?: string
  ASK?: string
  DATE?: string
  INCIDENT?: string
  OFFICIAL_NAME?: string
  OFFICIAL_TITLE?: string
  [key: string]: string | undefined
}

export interface DashboardStats {
  totalActionsThisWeek: number
  totalActionsThisMonth: number
  actionsByOfficial: Record<string, number>
  actionsByMethod: Record<OutreachMethod, number>
  responsesReceived: number
}

export const OUTREACH_METHODS: { value: OutreachMethod; label: string }[] = [
  { value: 'call', label: 'Phone Call' },
  { value: 'email', label: 'Email' },
  { value: 'website_form', label: 'Website Form' },
  { value: 'meeting', label: 'Meeting' },
]

export const OUTREACH_OUTCOMES: { value: OutreachOutcome; label: string }[] = [
  { value: 'left_voicemail', label: 'Left Voicemail' },
  { value: 'spoke_to_staff', label: 'Spoke to Staff' },
  { value: 'spoke_to_official', label: 'Spoke to Official' },
  { value: 'no_answer', label: 'No Answer' },
  { value: 'sent_email', label: 'Sent Email' },
  { value: 'got_reply', label: 'Got Reply' },
  { value: 'submitted_form', label: 'Submitted Form' },
  { value: 'attended_meeting', label: 'Attended Meeting' },
  { value: 'other', label: 'Other' },
]
