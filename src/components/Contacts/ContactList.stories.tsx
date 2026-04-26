import type { Meta, StoryObj } from '@storybook/react'
import { http, HttpResponse } from 'msw'
import ContactList from './ContactList'
import { StoreDecorator } from '@/test/storybook-utils'
import { mockContacts } from '@/mocks/data'

const meta: Meta<typeof ContactList> = {
  title: 'Components/ContactList',
  component: ContactList,
  decorators: [StoreDecorator],
  parameters: {
    layout: 'fullscreen',
    msw: {
      handlers: [
        http.get('/api/contacts', () => HttpResponse.json(mockContacts)),
        http.post('/api/contacts', async ({ request }) => {
          const body = await request.json() as { name: string; phone: string }
          return HttpResponse.json({ id: 'new-1', ...body }, { status: 201 })
        }),
        http.delete('/api/contacts/:id', () => new HttpResponse(null, { status: 204 })),
        http.post('/api/calls', () => HttpResponse.json({ id: 'c1', phoneNumber: '+1 555-0101', status: 'outgoing', direction: 'outbound', startedAt: new Date().toISOString() })),
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof ContactList>

export const Default: Story = {}

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/contacts', () => HttpResponse.json([])),
      ],
    },
  },
}

export const Loading: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/contacts', async () => {
          await new Promise((r) => setTimeout(r, 60_000))
          return HttpResponse.json([])
        }),
      ],
    },
  },
}
