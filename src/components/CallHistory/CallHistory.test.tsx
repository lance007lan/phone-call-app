import { describe, it, expect } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '@/mocks/server'
import CallHistory from './CallHistory'
import { renderWithProviders } from '@/test/test-utils'

const BASE = 'http://localhost'

describe('CallHistory', () => {
  it('renders call records', async () => {
    renderWithProviders(<CallHistory />)
    await waitFor(() => {
      expect(screen.getByText('Alice Johnson')).toBeInTheDocument()
    })
    expect(screen.getByText('Bob Smith')).toBeInTheDocument()
  })

  it('shows empty state when no records', async () => {
    server.use(http.get(`${BASE}/api/calls`, () => HttpResponse.json([])))
    renderWithProviders(<CallHistory />)
    await waitFor(() => {
      expect(screen.getByText('No recent calls')).toBeInTheDocument()
    })
  })

  it('shows error when fetch fails', async () => {
    server.use(http.get(`${BASE}/api/calls`, () => HttpResponse.error()))
    renderWithProviders(<CallHistory />)
    await waitFor(() => {
      expect(screen.getByText('Failed to load history')).toBeInTheDocument()
    })
  })

  it('shows Clear button when records exist', async () => {
    renderWithProviders(<CallHistory />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    expect(screen.getByTestId('clear-history-button')).toBeInTheDocument()
  })

  it('clears history on Clear click', async () => {
    const user = userEvent.setup()
    renderWithProviders(<CallHistory />)
    // Wait for initial data to load first, THEN add overrides
    await waitFor(() => screen.getByText('Alice Johnson'))
    server.use(
      http.delete(`${BASE}/api/calls`, () => new HttpResponse(null, { status: 204 })),
      http.get(`${BASE}/api/calls`, () => HttpResponse.json([])),
    )
    await user.click(screen.getByTestId('clear-history-button'))
    await waitFor(() => {
      expect(screen.getByText('No recent calls')).toBeInTheDocument()
    })
  })

  it('call-back button triggers a call', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<CallHistory />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    const record = screen.getByTestId('call-record-c1')
    await user.click(record.querySelector('button[aria-label^="Call back"]')!)
    await waitFor(() => {
      expect(store.getState().activeCall.phase).toBe('calling')
    })
  })
})
