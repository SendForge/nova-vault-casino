import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-casino-dark border-t border-white/5 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-white mb-4">NovaVault</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium online casino experience for North American players. Play responsibly.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-white mb-3">Casino</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/games" className="hover:text-casino-gold">All Games</Link></li>
              <li><Link to="/promotions" className="hover:text-casino-gold">Promotions</Link></li>
              <li><a href="#" className="hover:text-casino-gold">Live Casino</a></li>
              <li><a href="#" className="hover:text-casino-gold">Jackpots</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-white mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-casino-gold">Help Center</a></li>
              <li><a href="#" className="hover:text-casino-gold">Responsible Gaming</a></li>
              <li><a href="#" className="hover:text-casino-gold">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-white mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-casino-gold">Terms of Service</a></li>
              <li><a href="#" className="hover:text-casino-gold">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-casino-gold">Licensing</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2026 NovaVault Casino. All rights reserved. 21+ only. Play responsibly.
          </p>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="px-2 py-1 rounded bg-white/5">Licensed</span>
            <span className="px-2 py-1 rounded bg-white/5">SSL Secured</span>
            <span className="px-2 py-1 rounded bg-white/5">Responsible Gaming</span>
          </div>
        </div>
      </div>
    </footer>
  )
}