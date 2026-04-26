import { useState } from 'react'
import DialpadKey from './DialpadKey'
import { useInitiateCallMutation } from '@/api/callsApi'
import { useAppDispatch } from '@/store/hooks'
import { startCall, callConnected } from '@/store/slices/activeCallSlice'

const KEYS = [
  { digit: '1', sub: '' },
  { digit: '2', sub: 'ABC' },
  { digit: '3', sub: 'DEF' },
  { digit: '4', sub: 'GHI' },
  { digit: '5', sub: 'JKL' },
  { digit: '6', sub: 'MNO' },
  { digit: '7', sub: 'PQRS' },
  { digit: '8', sub: 'TUV' },
  { digit: '9', sub: 'WXYZ' },
  { digit: '*', sub: '' },
  { digit: '0', sub: '+' },
  { digit: '#', sub: '' },
]

export default function Dialpad() {
  const [number, setNumber] = useState('')
  const dispatch = useAppDispatch()
  const [initiateCall, { isLoading }] = useInitiateCallMutation()

  const handlePress = (digit: string) => setNumber((n) => n + digit)
  const handleBackspace = () => setNumber((n) => n.slice(0, -1))

  const handleCall = async () => {
    if (!number.trim()) return
    const phoneNumber = number.trim()
    dispatch(startCall({ phoneNumber }))
    setNumber('')
    try {
      await initiateCall({ phoneNumber }).unwrap()
      dispatch(callConnected(undefined))
    } catch {
      // call state will be dismissed if needed
    }
  }

  return (
    <div className="flex flex-col items-center px-6 py-4 gap-4" data-testid="dialpad">
      {/* Number display */}
      <div className="w-full flex items-center justify-between min-h-[3rem]">
        <div className="flex-1 text-center">
          <span className="text-3xl font-light tracking-widest" data-testid="dialpad-number">
            {number || <span className="text-gray-500 text-lg">Enter number</span>}
          </span>
        </div>
        {number && (
          <button
            type="button"
            onClick={handleBackspace}
            className="p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Backspace"
          >
            <BackspaceIcon />
          </button>
        )}
      </div>

      {/* Keys grid */}
      <div className="grid grid-cols-3 gap-3">
        {KEYS.map(({ digit, sub }) => (
          <DialpadKey key={digit} digit={digit} sub={sub} onPress={handlePress} />
        ))}
      </div>

      {/* Call button */}
      <button
        type="button"
        onClick={handleCall}
        disabled={!number.trim() || isLoading}
        className="mt-2 w-20 h-20 rounded-full bg-green-500 hover:bg-green-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center shadow-lg shadow-green-500/30"
        aria-label="Call"
        data-testid="call-button"
      >
        <CallIcon />
      </button>
    </div>
  )
}

function BackspaceIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75L14.25 12m0 0l2.25 2.25M14.25 12l2.25-2.25M14.25 12L12 14.25m-2.58 4.92l-6.375-6.375a1.125 1.125 0 010-1.59L9.42 4.83c.211-.211.498-.33.796-.33H19.5a2.25 2.25 0 012.25 2.25v10.5a2.25 2.25 0 01-2.25 2.25h-9.284c-.298 0-.585-.119-.796-.33z" />
    </svg>
  )
}

function CallIcon() {
  return (
    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  )
}
