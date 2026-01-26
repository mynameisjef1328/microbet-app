export interface Official {
  id: string;
  state: string;
  office: string;
  name: string;
  party: string;
  phone: string;
  website: string;
  email?: string;
  address?: string;
}

export interface StateInfo {
  name: string;
  zipPrefixes: string[];
}

export interface Script {
  id: string;
  title: string;
  description: string;
  subject: string;
  callScript: string;
  emailScript: string;
}

export interface OutreachLog {
  id?: string;
  deviceId: string;
  officialId: string;
  officialName: string;
  office: string;
  method: 'call' | 'email' | 'website' | 'meeting';
  outcome: 'left_voicemail' | 'spoke_to_staff' | 'no_answer' | 'sent_email' | 'got_reply' | 'other';
  timestamp: number;
  notes: string;
}

export interface PlaceholderValues {
  NAME: string;
  CITY: string;
  ASK: string;
  DATE: string;
  INCIDENT: string;
}
