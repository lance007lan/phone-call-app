import { describe, it, expect } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '@/mocks/server'
import ContactList from './ContactList'
import { renderWithProviders } from '@/test/test-utils'
import { mockContacts } from '@/mocks/data'

const BASE = 'http://localhost'

describe('ContactList', () => {
  it('renders contacts after loading', async () => {
    renderWithProviders(<ContactList />)
    await waitFor(() => {
      expect(screen.getByText('Alice Johnson')).toBeInTheDocument()
    })
    expect(screen.getByText('Bob Smith')).toBeInTheDocument()
  })

  it('shows loading state initially', () => {
    server.use(
      http.get(`${BASE}/api/contacts`, async () => {
        await new Promise((r) => setTimeout(r, 5000))
        return HttpResponse.json([])
      }),
    )
    renderWithProviders(<ContactList />)
    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })

  it('shows error when fetch fails', async () => {
    server.use(
      http.get(`${BASE}/api/contacts`, () => HttpResponse.error()),
    )
    renderWithProviders(<ContactList />)
    await waitFor(() => {
      expect(screen.getByText('Failed to load contacts')).toBeInTheDocument()
    })
  })

  it('filters contacts by search', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ContactList />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    await user.type(screen.getByTestId('search-input'), 'alice')
    expect(screen.getByText('Alice Johnson')).toBeInTheDocument()
    expect(screen.queryByText('Bob Smith')).not.toBeInTheDocument()
  })

  it('shows empty state when search has no results', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ContactList />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    await user.type(screen.getByTestId('search-input'), 'zzznobody')
    expect(screen.getByText('No contacts found')).toBeInTheDocument()
  })

  it('opens add contact modal', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ContactList />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    await user.click(screen.getByTestId('add-contact-button'))
    expect(screen.getByTestId('add-contact-modal')).toBeInTheDocument()
  })

  it('adds a new contact', async () => {
    const user = userEvent.setup()
    renderWithProviders(<ContactList />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    await user.click(screen.getByTestId('add-contact-button'))
    await user.type(screen.getByTestId('contact-name-input'), 'New Person')
    await user.type(screen.getByTestId('contact-phone-input'), '+1 555-9999')
    await user.click(screen.getByTestId('save-contact-button'))
    await waitFor(() => {
      expect(screen.queryByTestId('add-contact-modal')).not.toBeInTheDocument()
    })
  })

  it('renders call buttons for each contact', async () => {
    renderWithProviders(<ContactList />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    mockContacts.forEach((c) => {
      expect(screen.getByTestId(`call-contact-${c.id}`)).toBeInTheDocument()
    })
  })

  it('calling a contact updates active call state', async () => {
    const user = userEvent.setup()
    const { store } = renderWithProviders(<ContactList />)
    await waitFor(() => screen.getByText('Alice Johnson'))
    await user.click(screen.getByTestId('call-contact-1'))
    await waitFor(() => {
      expect(store.getState().activeCall.phase).toBe('calling')
    })
  })
})
