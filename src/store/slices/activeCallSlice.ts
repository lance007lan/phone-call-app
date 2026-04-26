import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { ActiveCallState } from '@/types'

const initialState: ActiveCallState = { phase: 'idle' }

const activeCallSlice = createSlice({
  name: 'activeCall',
  initialState: initialState as ActiveCallState,
  reducers: {
    startCall: (_, action: PayloadAction<{ phoneNumber: string; contactName?: string }>) => ({
      phase: 'calling' as const,
      phoneNumber: action.payload.phoneNumber,
      contactName: action.payload.contactName,
      startedAt: new Date().toISOString(),
    }),
    callConnected: (state, _action: PayloadAction<void>) => {
      if (state.phase === 'calling') {
        return {
          phase: 'connected' as const,
          phoneNumber: state.phoneNumber,
          contactName: state.contactName,
          startedAt: state.startedAt,
          muted: false,
          onHold: false,
        }
      }
    },
    toggleMute: (state, _action: PayloadAction<void>) => {
      if (state.phase === 'connected') {
        state.muted = !state.muted
      }
    },
    toggleHold: (state, _action: PayloadAction<void>) => {
      if (state.phase === 'connected') {
        state.onHold = !state.onHold
      }
    },
    endCall: (state, action: PayloadAction<{ durationSeconds: number }>) => {
      if (state.phase === 'calling' || state.phase === 'connected') {
        return {
          phase: 'ended' as const,
          phoneNumber: state.phoneNumber,
          contactName: state.contactName,
          durationSeconds: action.payload.durationSeconds,
        }
      }
    },
    dismissCall: (_state, _action: PayloadAction<void>): ActiveCallState => ({ phase: 'idle' }),
  },
})

export const { startCall, callConnected, toggleMute, toggleHold, endCall, dismissCall } =
  activeCallSlice.actions
export default activeCallSlice.reducer
