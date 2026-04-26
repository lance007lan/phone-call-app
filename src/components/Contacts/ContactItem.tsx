import type { Contact } from '@/types'
import { useInitiateCallMutation } from '@/api/callsApi'
import { useAppDispatch } from '@/store/hooks'
import { startCall, callConnected } from '@/store/slices/activeCallSlice'

interface ContactItemProps {
  contact: Contact
  onDelete?: (id: string) => void
}

export default function ContactItem({ contact, onDelete }: ContactItemProps) {
  const dispatch = useAppDispatch()
  const [initiateCall] = useInitiateCallMutation()

  const handleCall = async () => {
    dispatch(startCall({ phoneNumber: contact.phone, contactName: contact.name }))
    await initiateCall({
      phoneNumber: contact.phone,
      contactId: contact.id,
      contactName: contact.name,
    })
    setTimeout(() => dispatch(callConnected(undefined)), 2000)
  }

  const initials = contact.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
      data-testid={`contact-item-${contact.id}`}
    >
      <div className="w-11 h-11 rounded-full bg-phone-accent flex items-center justify-center text-sm font-semibold flex-shrink-0">
        {initials}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{contact.name}</p>
        <p className="text-sm text-gray-400 truncate">{contact.phone}</p>
      </div>

      <div className="flex items-center gap-2">
        {contact.favourite && (
          <span className="text-yellow-400 text-xs" title="Favourite">★</span>
        )}
        <button
          type="button"
          onClick={handleCall}
          className="p-2 rounded-full bg-green-500/20 hover:bg-green-500/40 text-green-400 transition-colors"
          aria-label={`Call ${contact.name}`}
          data-testid={`call-contact-${contact.id}`}
        >
          <PhoneIcon />
        </button>
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(contact.id)}
            className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-400 transition-colors"
            aria-label={`Delete ${contact.name}`}
          >
            <TrashIcon />
          </button>
        )}
      </div>
    </div>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  )
}
