import { describe, it, expect } from 'vitest'
import reducer, {
  startCall,
  callConnected,
  toggleMute,
  toggleHold,
  endCall,
  dismissCall,
} from './activeCallSlice'
import type { ActiveCallState } from '@/types'

const idle: ActiveCallState = { phase: 'idle' }

describe('activeCallSlice', () => {
  it('starts in idle phase', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual({ phase: 'idle' })
  })

  it('transitions to calling on startCall', () => {
    const state = reducer(idle, startCall({ phoneNumber: '+1 555-0101', contactName: 'Alice' }))
    expect(state.phase).toBe('calling')
    if (state.phase === 'calling') {
      expect(state.phoneNumber).toBe('+1 555-0101')
      expect(state.contactName).toBe('Alice')
    }
  })

  it('transitions to connected on callConnected', () => {
    const calling = reducer(idle, startCall({ phoneNumber: '+1 555-0101' }))
    const connected = reducer(calling, callConnected(undefined))
    expect(connected.phase).toBe('connected')
    if (connected.phase === 'connected') {
      expect(connected.muted).toBe(false)
      expect(connected.onHold).toBe(false)
    }
  })

  it('toggles mute', () => {
    const calling = reducer(idle, startCall({ phoneNumber: '+1 555-0101' }))
    const connected = reducer(calling, callConnected(undefined))
    const muted = reducer(connected, toggleMute(undefined))
    expect(muted.phase === 'connected' && (muted as Extract<ActiveCallState, { phase: 'connected' }>).muted).toBe(true)
    const unmuted = reducer(muted, toggleMute(undefined))
    expect(unmuted.phase === 'connected' && (unmuted as Extract<ActiveCallState, { phase: 'connected' }>).muted).toBe(false)
  })

  it('toggles hold', () => {
    const calling = reducer(idle, startCall({ phoneNumber: '+1 555-0101' }))
    const connected = reducer(calling, callConnected(undefined))
    const held = reducer(connected, toggleHold(undefined))
    expect(held.phase === 'connected' && (held as Extract<ActiveCallState, { phase: 'connected' }>).onHold).toBe(true)
  })

  it('ends a call', () => {
    const calling = reducer(idle, startCall({ phoneNumber: '+1 555-0101' }))
    const connected = reducer(calling, callConnected(undefined))
    const ended = reducer(connected, endCall({ durationSeconds: 90 }))
    expect(ended.phase).toBe('ended')
    if (ended.phase === 'ended') {
      expect(ended.durationSeconds).toBe(90)
    }
  })

  it('dismisses call back to idle', () => {
    const calling = reducer(idle, startCall({ phoneNumber: '+1 555-0101' }))
    const dismissed = reducer(calling, dismissCall(undefined))
    expect(dismissed.phase).toBe('idle')
  })
})
