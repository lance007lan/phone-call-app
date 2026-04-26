import type { Meta, StoryObj } from '@storybook/react'
import { http, HttpResponse } from 'msw'
import ActiveCall from './ActiveCall'
import { StoreDecorator } from '@/test/storybook-utils'
import type { ActiveCallState } from '@/types'

const meta: Meta<typeof ActiveCall> = {
  title: 'Components/ActiveCall',
  component: ActiveCall,
  decorators: [StoreDecorator],
  parameters: {
    layout: 'fullscreen',
    msw: {
      handlers: [
        http.patch('/api/calls/:id', () => HttpResponse.json({})),
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof ActiveCall>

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

const endedState: ActiveCallState = {
  phase: 'ended',
  phoneNumber: '+1 555-0101',
  contactName: 'Alice Johnson',
  durationSeconds: 125,
}

export const Calling: Story = {
  parameters: { activeCall: callingState },
}

export const Connected: Story = {
  parameters: { activeCall: connectedState },
}

export const Muted: Story = {
  parameters: { activeCall: { ...connectedState, muted: true } as ActiveCallState },
}

export const OnHold: Story = {
  parameters: { activeCall: { ...connectedState, onHold: true } as ActiveCallState },
}

export const Ended: Story = {
  parameters: { activeCall: endedState },
}

export const UnknownCaller: Story = {
  parameters: {
    activeCall: {
      phase: 'connected',
      phoneNumber: '+1 555-9999',
      startedAt: new Date().toISOString(),
      muted: false,
      onHold: false,
    } as ActiveCallState,
  },
}
