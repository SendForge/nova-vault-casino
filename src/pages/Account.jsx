import { Wallet, History, Gift, Settings, Shield } from 'lucide-react'

export default function Account() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold mb-8">My Account</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Balance card */}
        <div className="lg:col-span-1 card-glass p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-casino-gold/15 flex items-center justify-center">
              <Wallet size={20} className="text-casino-gold" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Available Balance</p>
              <p className="text-2xl font-bold">$1,250.00</p>
            </div>
          </div>
          <div className="flex gap-2 mt-6">
            <button className="btn-gold flex-1 text-sm">Deposit</button>
            <button className="btn-outline flex-1 text-sm">Withdraw</button>
          </div>
        </div>

        {/* Quick links */}
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          {[
            { icon: History, title: 'Transaction History', desc: 'View deposits & withdrawals' },
            { icon: Gift, title: 'My Bonuses', desc: 'Active and available offers' },
            { icon: Settings, title: 'Profile Settings', desc: 'Update your information' },
            { icon: Shield, title: 'Responsible Gaming', desc: 'Limits & self-exclusion' },
          ].map((item) => (
            <button
              key={item.title}
              className="card-glass p-5 text-left hover:border-casino-gold/30 transition-colors"
            >
              <item.icon size={22} className="text-casino-gold mb-3" />
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent activity placeholder */}
      <div className="mt-8 card-glass p-6">
        <h2 className="font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { type: 'Deposit', amount: '+$500.00', date: 'Dec 24, 2026', status: 'Completed' },
            { type: 'Bonus Claimed', amount: '+$100 Free Spins', date: 'Dec 23, 2026', status: 'Active' },
            { type: 'Withdrawal', amount: '-$200.00', date: 'Dec 20, 2026', status: 'Completed' },
          ].map((tx, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <div>
                <p className="font-medium text-sm">{tx.type}</p>
                <p className="text-xs text-gray-500">{tx.date}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-sm">{tx.amount}</p>
                <p className="text-xs text-green-400">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}