import type { CallRecord } from '@/types'
import { useInitiateCallMutation } from '@/api/callsApi'
import { useAppDispatch } from '@/store/hooks'
import { startCall, callConnected } from '@/store/slices/activeCallSlice'

interface CallHistoryItemProps {
  record: CallRecord
}

function formatDuration(seconds?: number) {
  if (!seconds) return ''
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return m > 0 ? `${m}m ${s}s` : `${s}s`
}

function formatTime(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const diffH = (now.getTime() - d.getTime()) / 3600_000
  if (diffH < 1) return `${Math.round(diffH * 60)}m ago`
  if (diffH < 24) return `${Math.floor(diffH)}h ago`
  if (diffH < 48) return 'Yesterday'
  return d.toLocaleDateString()
}

const statusConfig = {
  outgoing: { label: 'Outgoing', color: 'text-blue-400', arrow: '↗' },
  incoming: { label: 'Incoming', color: 'text-green-400', arrow: '↙' },
  missed: { label: 'Missed', color: 'text-red-400', arrow: '↙' },
  rejected: { label: 'Rejected', color: 'text-orange-400', arrow: '↙' },
}

export default function CallHistoryItem({ record }: CallHistoryItemProps) {
  const dispatch = useAppDispatch()
  const [initiateCall] = useInitiateCallMutation()
  const cfg = statusConfig[record.status]

  const handleCallBack = async () => {
    dispatch(startCall({ phoneNumber: record.phoneNumber, contactName: record.contactName }))
    await initiateCall({
      phoneNumber: record.phoneNumber,
      contactId: record.contactId,
      contactName: record.contactName,
    })
    setTimeout(() => dispatch(callConnected(undefined)), 2000)
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors" data-testid={`call-record-${record.id}`}>
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
          record.status === 'missed' ? 'bg-red-500/20' : 'bg-white/10'
        }`}
      >
        <span className={cfg.color}>{cfg.arrow}</span>
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">
          {record.contactName ?? record.phoneNumber}
        </p>
        <p className={`text-xs ${cfg.color}`}>
          {cfg.label}
          {record.durationSeconds ? ` · ${formatDuration(record.durationSeconds)}` : ''}
        </p>
      </div>

      <div className="flex flex-col items-end gap-1">
        <span className="text-xs text-gray-500">{formatTime(record.startedAt)}</span>
        <button
          type="button"
          onClick={handleCallBack}
          className="p-1.5 rounded-full bg-green-500/20 hover:bg-green-500/40 text-green-400 transition-colors"
          aria-label={`Call back ${record.contactName ?? record.phoneNumber}`}
        >
          <SmallPhoneIcon />
        </button>
      </div>
    </div>
  )
}

function SmallPhoneIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  )
}
