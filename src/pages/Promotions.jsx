export default function Promotions() {
  const promos = [
    {
      id: 1,
      title: 'Welcome Package',
      description: 'Get up to $1,000 + 100 Free Spins across your first 3 deposits.',
      badge: 'New Players',
      cta: 'Claim Now',
    },
    {
      id: 2,
      title: 'Weekly Reload',
      description: '50% match up to $200 every Monday. Valid for slots and table games.',
      badge: 'Weekly',
      cta: 'Claim Bonus',
    },
    {
      id: 3,
      title: 'VIP Cashback',
      description: 'Up to 15% weekly cashback for VIP members. No wagering requirements.',
      badge: 'VIP',
      cta: 'Learn More',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold mb-2">Promotions</h1>
      <p className="text-gray-400 mb-8">Exclusive offers and bonuses for NovaVault players.</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promos.map((promo) => (
          <div key={promo.id} className="card-glass p-6 flex flex-col">
            <span className="inline-flex self-start px-2.5 py-0.5 rounded-full text-xs font-semibold bg-casino-gold/15 text-casino-gold mb-4">
              {promo.badge}
            </span>
            <h3 className="text-lg font-semibold">{promo.title}</h3>
            <p className="text-sm text-gray-400 mt-2 flex-1">{promo.description}</p>
            <button className="btn-gold mt-6 w-full">{promo.cta}</button>
          </div>
        ))}
      </div>
    </div>
  )
}