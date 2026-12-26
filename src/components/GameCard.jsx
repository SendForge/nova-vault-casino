export default function GameCard({ game }) {
  return (
    <div className="group relative card-glass overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-gold">
      <div className="aspect-[4/3] bg-gradient-to-br from-casino-card to-casino-dark relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl opacity-30">{game.emoji}</span>
        </div>
        {game.badge && (
          <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded bg-casino-gold text-casino-black">
            {game.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="btn-gold text-sm px-5 py-2">
            Play Now
          </button>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm truncate">{game.name}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{game.provider}</p>
      </div>
    </div>
  )
}