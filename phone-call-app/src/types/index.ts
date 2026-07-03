export interface Contact {
  id: string
  name: string
  phone: string
  avatar?: string
  favourite?: boolean
}

export type CallStatus = 'incoming' | 'outgoing' | 'missed' | 'rejected'
export type CallDirection = 'inbound' | 'outbound'

export interface CallRecord {
  id: string
  contactId?: string
  contactName?: string
  phoneNumber: string
  status: CallStatus
  direction: CallDirection
  startedAt: string
  endedAt?: string
  durationSeconds?: number
}

export type ActiveCallState =
  | { phase: 'idle' }
  | { phase: 'calling'; phoneNumber: string; contactName?: string; startedAt: string }
  | { phase: 'connected'; phoneNumber: string; contactName?: string; startedAt: string; muted: boolean; onHold: boolean }
  | { phase: 'ended'; phoneNumber: string; contactName?: string; durationSeconds: number }
