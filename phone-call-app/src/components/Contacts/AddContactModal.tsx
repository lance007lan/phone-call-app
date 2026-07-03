import { useState } from 'react'
import { useAddContactMutation } from '@/api/contactsApi'

interface AddContactModalProps {
  onClose: () => void
}

export default function AddContactModal({ onClose }: AddContactModalProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [addContact, { isLoading }] = useAddContactMutation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    await addContact({ name: name.trim(), phone: phone.trim() })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      data-testid="add-contact-modal"
    >
      <div className="w-full max-w-sm bg-phone-surface border border-white/10 rounded-2xl p-6 shadow-2xl">
        <h2 className="text-lg font-semibold mb-4">New Contact</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-green-500"
            data-testid="contact-name-input"
          />
          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full bg-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-green-500"
            data-testid="contact-phone-input"
          />
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !name.trim() || !phone.trim()}
              className="flex-1 py-3 rounded-xl bg-green-500 hover:bg-green-400 disabled:opacity-50 transition-colors font-medium"
              data-testid="save-contact-button"
            >
              {isLoading ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
