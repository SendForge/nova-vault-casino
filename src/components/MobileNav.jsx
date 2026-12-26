import { NavLink } from 'react-router-dom'
import { Home, Gamepad2, Gift, User } from 'lucide-react'

const links = [
  { to: '/', icon: Home, label: 'Lobby' },
  { to: '/games', icon: Gamepad2, label: 'Games' },
  { to: '/promotions', icon: Gift, label: 'Promos' },
  { to: '/account', icon: User, label: 'Account' },
]

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-casino-dark/95 backdrop-blur-lg border-t border-white/5">
      <div className="flex items-center justify-around h-16">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium transition-colors ${
                isActive ? 'text-casino-gold' : 'text-gray-400'
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}