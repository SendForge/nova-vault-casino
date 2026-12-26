import { Link, NavLink } from 'react-router-dom'
import { Search, User, Wallet } from 'lucide-react'

 cons  t navLinks = [
  { to: '/', label: 'Lobby' },
  { to: '/games', label: 'Games' },
  { to: '/promotions', label: 'Promotions' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-casino-black/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-casino-gold to-yellow-600 flex items-center justify-center font-bold text-casino-black">
              N
            </div>
            <span className="text-xl font-bold tracking-tight">
              Nova<span className="text-casino-gold">Vault</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-casino-gold bg-casino-gold/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5">
              <Search size={20} />
            </button>
            
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-casino-card border border-white/5">
              <Wallet size={16} className="text-casino-gold" />
              <span className="text-sm font-medium">$1,250.00</span>
            </div>

            <Link
              to="/account"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-casino-gold/10 text-casino-gold hover:bg-casino-gold/20 transition-colors"
            >
              <User size={18} />
              <span className="hidden sm:inline text-sm font-medium">Account</span>
            </Link>

            <button className="btn-gold text-sm hidden sm:inline-flex">
              Deposit
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}