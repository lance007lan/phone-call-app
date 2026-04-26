import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Relative URL works in the browser; Vitest (jsdom) needs an absolute URL
// because Node fetch rejects relative-only URLs.
const baseUrl = import.meta.env.VITEST ? 'http://localhost/api' : '/api'

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes: ['Contact', 'Call'],
  endpoints: () => ({}),
})