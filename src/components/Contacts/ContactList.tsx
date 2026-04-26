import { useState } from 'react'
import { useGetContactsQuery, useDeleteContactMutation } from '@/api/contactsApi'
import ContactItem from './ContactItem'
import AddContactModal from './AddContactModal'

export default function ContactList() {
  const { data: contacts = [], isLoading, isError } = useGetContactsQuery()
  const [deleteContact] = useDeleteContactMutation()
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search),
  )

  return (
    <div className="flex flex-col h-full" data-testid="contact-list">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-semibold">Contacts</h1>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="w-8 h-8 rounded-full bg-green-500 hover:bg-green-400 flex items-center justify-center transition-colors"
            aria-label="Add contact"
            data-testid="add-contact-button"
          >
            <PlusIcon />
          </button>
        </div>
        <input
          type="search"
          placeholder="Search contacts…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-green-500"
          data-testid="search-input"
        />
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto divide-y divide-white/5">
        {isLoading && (
          <div className="flex items-center justify-center py-16 text-gray-400">
            Loading…
          </div>
        )}
        {isError && (
          <div className="flex items-center justify-center py-16 text-red-400">
            Failed to load contacts
          </div>
        )}
        {!isLoading && !isError && filtered.length === 0 && (
          <div className="flex items-center justify-center py-16 text-gray-500">
            No contacts found
          </div>
        )}
        {filtered.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            onDelete={(id) => deleteContact(id)}
          />
        ))}
      </div>

      {showAdd && <AddContactModal onClose={() => setShowAdd(false)} />}
    </div>
  )
}

function PlusIcon() {
  return (
    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  )
}
