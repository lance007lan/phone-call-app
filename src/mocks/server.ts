import { setupServer } from 'msw/node'
import { buildHandlers } from './handlers'

// In Node tests, fetch requires absolute URLs. Our baseApi uses
// 'http://localhost/api' when VITEST=true, so we match with the same origin.
export const server = setupServer(...buildHandlers('http://localhost'))
