import type { Meta, StoryObj } from '@storybook/react'
import { http, HttpResponse } from 'msw'
import Dialpad from './Dialpad'
import { StoreDecorator } from '@/test/storybook-utils'

const meta: Meta<typeof Dialpad> = {
  title: 'Components/Dialpad',
  component: Dialpad,
  decorators: [StoreDecorator],
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [
        http.post('/api/calls', () => HttpResponse.json({ id: 'c1', phoneNumber: '555-0100', status: 'outgoing', direction: 'outbound', startedAt: new Date().toISOString() })),
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof Dialpad>

export const Default: Story = {}

export const WithNumber: Story = {
  play: async ({ canvasElement }) => {
    const { within, userEvent } = await import('@storybook/test')
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByLabelText('5'))
    await userEvent.click(canvas.getByLabelText('5'))
    await userEvent.click(canvas.getByLabelText('5'))
  },
}
