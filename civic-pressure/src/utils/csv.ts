import { OutreachLog } from '../types';

export function exportToCSV(logs: OutreachLog[]): void {
  const headers = ['Date', 'Official', 'Office', 'Method', 'Outcome', 'Notes'];

  const rows = logs.map(log => [
    new Date(log.timestamp).toLocaleString(),
    log.officialName,
    log.office,
    formatMethod(log.method),
    formatOutcome(log.outcome),
    `"${(log.notes || '').replace(/"/g, '""')}"`,
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `civic-pressure-log-${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function formatMethod(method: string): string {
  const methods: Record<string, string> = {
    call: 'Phone Call',
    email: 'Email',
    website: 'Website Form',
    meeting: 'Meeting',
  };
  return methods[method] || method;
}

function formatOutcome(outcome: string): string {
  const outcomes: Record<string, string> = {
    left_voicemail: 'Left Voicemail',
    spoke_to_staff: 'Spoke to Staff',
    no_answer: 'No Answer',
    sent_email: 'Sent Email',
    got_reply: 'Got Reply',
    other: 'Other',
  };
  return outcomes[outcome] || outcome;
}
