import { useGetCallHistoryQuery, useClearCallHistoryMutation } from '@/api/callsApi'
import CallHistoryItem from './CallHistoryItem'

export default function CallHistory() {
  const { data: records = [], isLoading, isError } = useGetCallHistoryQuery()
  const [clearHistory, { isLoading: clearing }] = useClearCallHistoryMutation()

  return (
    <div className="flex flex-col h-full" data-testid="call-history">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <h1 className="text-xl font-semibold">Recent</h1>
        {records.length > 0 && (
          <button
            type="button"
            onClick={() => clearHistory()}
            disabled={clearing}
            className="text-sm text-red-400 hover:text-red-300 disabled:opacity-50 transition-colors"
            data-testid="clear-history-button"
          >
            Clear
          </button>
        )}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto divide-y divide-white/5">
        {isLoading && (
          <div className="flex items-center justify-center py-16 text-gray-400">Loading…</div>
        )}
        {isError && (
          <div className="flex items-center justify-center py-16 text-red-400">
            Failed to load history
          </div>
        )}
        {!isLoading && !isError && records.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-500 gap-2">
            <span className="text-4xl">📞</span>
            <span>No recent calls</span>
          </div>
        )}
        {records.map((record) => (
          <CallHistoryItem key={record.id} record={record} />
        ))}
      </div>
    </div>
  )
}
