import { baseApi } from './baseApi'
import type { Contact } from '@/types'

export const contactsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getContacts: builder.query<Contact[], void>({
      query: () => '/contacts',
      providesTags: ['Contact'],
    }),
    addContact: builder.mutation<Contact, Omit<Contact, 'id'>>({
      query: (body) => ({ url: '/contacts', method: 'POST', body }),
      invalidatesTags: ['Contact'],
    }),
    deleteContact: builder.mutation<void, string>({
      query: (id) => ({ url: `/contacts/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Contact'],
    }),
  }),
})

export const { useGetContactsQuery, useAddContactMutation, useDeleteContactMutation } =
  contactsApi
