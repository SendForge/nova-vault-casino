import { Link } from 'react-router-dom'
import GameCard from '../components/GameCard'
import { featuredGames, categories } from '../data/games'
import { ChevronRight, Zap, Shield, Headphones } from 'lucide-react'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-casino-gold/10 via-transparent to-blue-900/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-casino-gold/10 text-casino-gold text-xs font-medium mb-4">
              <Zap size={14} />
              Welcome Bonus up to $1,000
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Premium Casino
              <span className="block text-casino-gold">Experience</span>
            </h1>
            <p className="mt-4 text-lg text-gray-400 max-w-lg">
              Thousands of slots, live dealers, and exclusive jackpots. Built for North American players.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/games" className="btn-gold">
                Explore Games
              </Link>
              <button className="btn-outline">
                Claim Bonus
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-white/5 bg-casino-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-casino-gold" />
              <span>Licensed & Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-casino-gold" />
              <span>Instant Withdrawals</span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones size={16} className="text-casino-gold" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Categories</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/games?category=${cat.id}`}
              className="card-glass p-4 text-center hover:border-casino-gold/30 transition-colors"
            >
              <div className="font-medium">{cat.name}</div>
              <div className="text-xs text-gray-500 mt-1">{cat.count} games</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Games */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Featured Games</h2>
          <Link to="/games" className="text-sm text-casino-gold flex items-center gap-1 hover:underline">
            View all <ChevronRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Promo banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-casino-gold/20 via-casino-card to-blue-900/20 border border-casino-gold/20 p-8 md:p-12">
          <div className="relative z-10 max-w-lg">
            <h3 className="text-2xl md:text-3xl font-bold">Welcome Package</h3>
            <p className="mt-2 text-gray-300">
              Get up to $1,000 + 100 Free Spins on your first deposits.
            </p>
            <button className="btn-gold mt-6">Claim Offer</button>
          </div>
        </div>
      </section>
    </div>
  )
}