import type { Meta, StoryObj } from '@storybook/react'
import { http, HttpResponse } from 'msw'
import CallHistory from './CallHistory'
import { StoreDecorator } from '@/test/storybook-utils'
import { mockCallHistory } from '@/mocks/data'

const meta: Meta<typeof CallHistory> = {
  title: 'Components/CallHistory',
  component: CallHistory,
  decorators: [StoreDecorator],
  parameters: {
    layout: 'fullscreen',
    msw: {
      handlers: [
        http.get('/api/calls', () => HttpResponse.json(mockCallHistory)),
        http.delete('/api/calls', () => new HttpResponse(null, { status: 204 })),
        http.post('/api/calls', () => HttpResponse.json({ id: 'c99', phoneNumber: '+1 555-0101', status: 'outgoing', direction: 'outbound', startedAt: new Date().toISOString() })),
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof CallHistory>

export const Default: Story = {}

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/calls', () => HttpResponse.json([])),
        http.delete('/api/calls', () => new HttpResponse(null, { status: 204 })),
      ],
    },
  },
}
