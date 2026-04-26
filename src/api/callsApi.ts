import { baseApi } from './baseApi'
import type { CallRecord } from '@/types'

interface InitiateCallPayload {
  phoneNumber: string
  contactId?: string
  contactName?: string
}

interface UpdateCallPayload {
  id: string
  endedAt?: string
  durationSeconds?: number
}

export const callsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCallHistory: builder.query<CallRecord[], void>({
      query: () => '/calls',
      providesTags: ['Call'],
    }),
    initiateCall: builder.mutation<CallRecord, InitiateCallPayload>({
      query: (body) => ({ url: '/calls', method: 'POST', body }),
      invalidatesTags: ['Call'],
    }),
    updateCall: builder.mutation<CallRecord, UpdateCallPayload>({
      query: ({ id, ...body }) => ({ url: `/calls/${id}`, method: 'PATCH', body }),
      invalidatesTags: ['Call'],
    }),
    clearCallHistory: builder.mutation<void, void>({
      query: () => ({ url: '/calls', method: 'DELETE' }),
      invalidatesTags: ['Call'],
    }),
  }),
})

export const {
  useGetCallHistoryQuery,
  useInitiateCallMutation,
  useUpdateCallMutation,
  useClearCallHistoryMutation,
} = callsApi
