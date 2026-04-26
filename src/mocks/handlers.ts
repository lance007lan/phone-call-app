import { http, HttpResponse, delay } from 'msw'
import { mockContacts, mockCallHistory } from './data'
import type { Contact, CallRecord } from '@/types'

let contacts = [...mockContacts]
let callHistory = [...mockCallHistory]
let callIdCounter = 100

// buildHandlers accepts a base so the same logic works for:
//   - browser service worker  (base = '' → relative paths like /api/contacts)
//   - Node msw/node in tests  (base = 'http://localhost' → absolute URLs)
export function buildHandlers(base = '') {
  return [
    http.get(`${base}/api/contacts`, async () => {
      await delay(300)
      return HttpResponse.json(contacts)
    }),

    http.post(`${base}/api/contacts`, async ({ request }) => {
      await delay(300)
      const body = (await request.json()) as Omit<Contact, 'id'>
      const newContact: Contact = { ...body, id: String(Date.now()) }
      contacts = [...contacts, newContact]
      return HttpResponse.json(newContact, { status: 201 })
    }),

    http.delete(`${base}/api/contacts/:id`, async ({ params }) => {
      await delay(200)
      contacts = contacts.filter((c) => c.id !== params.id)
      return new HttpResponse(null, { status: 204 })
    }),

    http.get(`${base}/api/calls`, async () => {
      await delay(300)
      return HttpResponse.json(callHistory)
    }),

    http.post(`${base}/api/calls`, async ({ request }) => {
      await delay(2000)
      const body = (await request.json()) as { phoneNumber: string; contactId?: string; contactName?: string }
      const newRecord: CallRecord = {
        id: `c${callIdCounter++}`,
        phoneNumber: body.phoneNumber,
        contactId: body.contactId,
        contactName: body.contactName,
        status: 'outgoing',
        direction: 'outbound',
        startedAt: new Date().toISOString(),
      }
      callHistory = [newRecord, ...callHistory]
      return HttpResponse.json(newRecord, { status: 201 })
    }),

    http.patch(`${base}/api/calls/:id`, async ({ params, request }) => {
      await delay(200)
      const body = (await request.json()) as Partial<CallRecord>
      callHistory = callHistory.map((c) =>
        c.id === params.id ? { ...c, ...body } : c,
      )
      const updated = callHistory.find((c) => c.id === params.id)
      return HttpResponse.json(updated)
    }),

    http.delete(`${base}/api/calls`, async () => {
      await delay(200)
      callHistory = []
      return new HttpResponse(null, { status: 204 })
    }),
  ]
}

// Browser handlers use relative paths (no base needed — service worker intercepts by path)
export const handlers = buildHandlers()
