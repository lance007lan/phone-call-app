import { NavLink, Outlet } from 'react-router-dom'
import ActiveCall from '@/components/ActiveCall/ActiveCall'
import { useAppSelector } from '@/store/hooks'

const navItems = [
  { to: '/', label: 'Keypad', icon: KeypadIcon, end: true },
  { to: '/contacts', label: 'Contacts', icon: ContactsIcon },
  { to: '/history', label: 'Recent', icon: HistoryIcon },
]

export default function Layout() {
  const activeCall = useAppSelector((s) => s.activeCall)
  const callActive = activeCall.phase !== 'idle'

  return (
    <div className="phone-frame shadow-2xl">
      {/* Status bar */}
      <div className="flex items-center justify-between px-5 py-2 text-xs text-gray-400 bg-phone-dark/50">
        <span>9:41</span>
        <span className="font-semibold text-white text-sm">Phone</span>
        <span>●●●●</span>
      </div>

      {/* Page content */}
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>

      {/* Active call overlay */}
      {callActive && (
        <div className="absolute inset-0 z-50 bg-phone-dark/95 backdrop-blur-sm">
          <ActiveCall />
        </div>
      )}

      {/* Bottom nav */}
      <nav className="flex border-t border-white/10 bg-phone-dark/80 backdrop-blur-sm">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-1 py-3 text-xs transition-colors ${
                isActive ? 'text-green-400' : 'text-gray-400 hover:text-gray-200'
              }`
            }
          >
            <Icon className="w-6 h-6" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

function KeypadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
    </svg>
  )
}

function ContactsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  )
}

function HistoryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}
