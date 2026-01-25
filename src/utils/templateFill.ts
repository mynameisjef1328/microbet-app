import type { PlaceholderValues } from '../types'

/**
 * Fills in template placeholders with provided values
 * Placeholders are in the format {PLACEHOLDER_NAME}
 */
export function fillTemplate(template: string, values: PlaceholderValues): string {
  let result = template

  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined && value !== '') {
      const placeholder = new RegExp(`\\{${key}\\}`, 'g')
      result = result.replace(placeholder, value)
    }
  }

  return result
}

/**
 * Extracts all placeholder names from a template
 */
export function extractPlaceholders(template: string): string[] {
  const matches = template.match(/\{([A-Z_]+)\}/g)
  if (!matches) return []

  const placeholders = matches.map(match => match.slice(1, -1))
  return [...new Set(placeholders)]
}

/**
 * Checks if a template has any unfilled placeholders
 */
export function hasUnfilledPlaceholders(text: string): boolean {
  return /\{[A-Z_]+\}/.test(text)
}

/**
 * Get placeholder label for display
 */
export function getPlaceholderLabel(placeholder: string): string {
  const labels: Record<string, string> = {
    NAME: 'Your Name',
    CITY: 'Your City',
    STATE: 'Your State',
    ASK: 'Your Specific Request',
    DATE: 'Date (if applicable)',
    INCIDENT: 'Incident Description',
    OFFICIAL_NAME: 'Official\'s Name',
    OFFICIAL_TITLE: 'Official\'s Title',
  }

  return labels[placeholder] || placeholder.replace(/_/g, ' ').toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase())
}

/**
 * Creates a mailto link with subject and body
 */
export function createMailtoLink(
  email: string,
  subject: string,
  body: string
): string {
  const encodedSubject = encodeURIComponent(subject)
  const encodedBody = encodeURIComponent(body)
  return `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`
}

/**
 * Creates a tel link for phone calls
 */
export function createTelLink(phone: string): string {
  const cleanPhone = phone.replace(/[^0-9+]/g, '')
  return `tel:${cleanPhone}`
}
