import { useEffect, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { toggleMute, toggleHold, endCall, dismissCall } from '@/store/slices/activeCallSlice'
import { useUpdateCallMutation } from '@/api/callsApi'

export default function ActiveCall() {
  const dispatch = useAppDispatch()
  const state = useAppSelector((s) => s.activeCall)
  const [updateCall] = useUpdateCallMutation()
  const [elapsed, setElapsed] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const callIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (state.phase === 'connected') {
      intervalRef.current = setInterval(() => setElapsed((e) => e + 1), 1000)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [state.phase])

  if (state.phase === 'idle') return null

  const name = state.contactName
  const phoneNumber = state.phoneNumber

  const handleHangUp = async () => {
    const duration = elapsed
    dispatch(endCall({ durationSeconds: duration }))
    if (callIdRef.current) {
      await updateCall({
        id: callIdRef.current,
        endedAt: new Date().toISOString(),
        durationSeconds: duration,
      })
    }
    setTimeout(() => dispatch(dismissCall()), 2000)
  }

  const formatElapsed = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    const sec = (s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  const initials = name
    ? name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()
    : phoneNumber.slice(-2)

  return (
    <div className="flex flex-col items-center justify-between h-full px-8 py-12" data-testid="active-call">
      {/* Top info */}
      <div className="flex flex-col items-center gap-4 mt-8">
        <div className="relative">
          {state.phase === 'calling' && (
            <>
              <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping" />
              <span className="absolute inset-0 rounded-full bg-green-500/20 animate-pulse" />
            </>
          )}
          <div className="relative w-24 h-24 rounded-full bg-phone-accent flex items-center justify-center text-3xl font-semibold z-10">
            {initials}
          </div>
        </div>

        <div className="text-center">
          <p className="text-2xl font-light">{name ?? phoneNumber}</p>
          {name && <p className="text-gray-400 mt-1">{phoneNumber}</p>}
          <p className="text-green-400 mt-2 text-sm">
            {state.phase === 'calling' && 'Calling…'}
            {state.phase === 'connected' && formatElapsed(elapsed)}
            {state.phase === 'ended' && `Call ended · ${formatElapsed(state.durationSeconds)}`}
          </p>
        </div>
      </div>

      {/* Controls */}
      {state.phase === 'connected' && (
        <div className="flex gap-6">
          <CallActionButton
            label={state.muted ? 'Unmute' : 'Mute'}
            active={state.muted}
            onClick={() => dispatch(toggleMute())}
            icon={<MicIcon muted={state.muted} />}
          />
          <CallActionButton
            label={state.onHold ? 'Resume' : 'Hold'}
            active={state.onHold}
            onClick={() => dispatch(toggleHold())}
            icon={<PauseIcon />}
          />
          <CallActionButton
            label="Speaker"
            active={false}
            onClick={() => {}}
            icon={<SpeakerIcon />}
          />
        </div>
      )}

      {/* Hang up */}
      <div>
        {(state.phase === 'calling' || state.phase === 'connected') && (
          <button
            type="button"
            onClick={handleHangUp}
            className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-400 active:scale-95 transition-all flex items-center justify-center shadow-lg shadow-red-500/30"
            aria-label="Hang up"
            data-testid="hang-up-button"
          >
            <HangUpIcon />
          </button>
        )}
        {state.phase === 'ended' && (
          <button
            type="button"
            onClick={() => dispatch(dismissCall())}
            className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm"
          >
            Close
          </button>
        )}
      </div>
    </div>
  )
}

function CallActionButton({
  label,
  active,
  onClick,
  icon,
}: {
  label: string
  active: boolean
  onClick: () => void
  icon: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-colors ${
        active ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
      }`}
    >
      {icon}
      <span className="text-xs text-gray-300">{label}</span>
    </button>
  )
}

function MicIcon({ muted }: { muted: boolean }) {
  return muted ? (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.531V19.94a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.506-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  ) : (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
    </svg>
  )
}

function SpeakerIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  )
}

function HangUpIcon() {
  return (
    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.07a3 3 0 01-2.991 2.77H8.084a3 3 0 01-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 013.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 00-6 0v-.113c0-.794.609-1.428 1.364-1.452z" />
    </svg>
  )
}
