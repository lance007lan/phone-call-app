import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ActiveCall from './ActiveCall'
import { renderWithProviders } from '@/test/test-utils'
import type { ActiveCallState } from '@/types'

const callingState: ActiveCallState = {
  phase: 'calling',
  phoneNumber: '+1 555-0101',
  contactName: 'Alice Johnson',
  startedAt: new Date().toISOString(),
}

const connectedState: ActiveCallState = {
  phase: 'connected',
  phoneNumber: '+1 555-0101',
  contactName: 'Alice Johnson',
  startedAt: new Date().toISOString(),
  muted: false,
  onHold: false,
}

describe('ActiveCall', () => {
  it('renders nothing when idle', () => {
    const { container } = renderWithProviders(<ActiveCall />, {
      preloadedState: { activeCall: { phase: 'idle' } },
    })
    expect(container).toBeEmptyDOMElement()
  })

  it('shows Calling… when phase is calling', () => {
    renderWithProviders(<ActiveCall />, {
      preloadedState: { activeCall: callingState },
    })
    expect(screen.getByText('Calling…')).toBeInTheDocument()
    expect(screen.getByText('Alice Johnson')).toBeInTheDocument()
  })

  it('shows hang up button when calling', () => {
    renderWithProviders(<ActiveCall />, {
      preloadedState: { activeCall: callingState },
    })
    expect(screen.getByTestId('hang-up-button')).toBeInTheDocument()
  })

  it('shows call controls when connected', () => {
    renderWithProviders(<ActiveCall />, {
      preloadedState: { activeCall: connectedState },
    })
    expect(screen.getByText('Mute')).toBeInTheDocument()
    expect(screen.getByText('Hold')).toBeInTheDocument()
    expect(screen.getByText('Speaker')).toBeInTheDocument()
  })

  it('toggles mute', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<ActiveCall />, {
      preloadedState: { activeCall: connectedState },
    })
    await user.click(screen.getByText('Mute'))
    const state = store.getState().activeCall
    expect(state.phase === 'connected' && (state as Extract<ActiveCallState, { phase: 'connected' }>).muted).toBe(true)
  })

  it('toggles hold', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<ActiveCall />, {
      preloadedState: { activeCall: connectedState },
    })
    await user.click(screen.getByText('Hold'))
    const state = store.getState().activeCall
    expect(state.phase === 'connected' && (state as Extract<ActiveCallState, { phase: 'connected' }>).onHold).toBe(true)
  })

  it('ends the call on hang up', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<ActiveCall />, {
      preloadedState: { activeCall: connectedState },
    })
    await user.click(screen.getByTestId('hang-up-button'))
    expect(store.getState().activeCall.phase).toBe('ended')
  })

  it('shows ended state with duration', () => {
    renderWithProviders(<ActiveCall />, {
      preloadedState: {
        activeCall: {
          phase: 'ended',
          phoneNumber: '+1 555-0101',
          contactName: 'Alice Johnson',
          durationSeconds: 125,
        },
      },
    })
    expect(screen.getByText(/Call ended/)).toBeInTheDocument()
  })
})
