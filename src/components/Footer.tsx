import { ExternalLink } from 'lucide-react'

const parsisLinks = [
  { href: 'https://parsis.ngo', label: 'Main Site' },
  { href: 'https://parsis.ngo/donate', label: 'Donate' },
  { href: 'https://parsis.ngo/campaigns', label: 'Campaigns' },
  { href: 'https://parsis.ngo/about', label: 'About Us' },
]

const migaLinks = [
  { href: 'https://miga.us.org', label: 'Foundation' },
  { href: 'https://migaprotocol.xyz', label: 'Protocol' },
  { href: 'https://pars.ngo', label: 'PARS Governance' },
]

const socialLinks = [
  { href: 'https://twitter.com/parsisaid', label: 'Twitter' },
  { href: 'https://discord.gg/parsis', label: 'Discord' },
  { href: 'https://t.me/parsisaid', label: 'Telegram' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-pars-deep py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">PARSIS NGO</h4>
            <ul className="space-y-2">
              {parsisLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">MIGA Ecosystem</h4>
            <ul className="space-y-2">
              {migaLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Community</h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Supported Chains</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Ethereum Mainnet</li>
              <li>Arbitrum</li>
              <li>Base</li>
              <li>Polygon</li>
              <li>Lux Network</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl gradient-text font-bold">PARSIS</span>
            <span className="text-white/40">|</span>
            <span className="text-white/60 text-sm">Humanitarian Aid</span>
          </div>
          <p className="text-white/40 text-sm">
            2026 PARSIS NGO. Part of the MIGA ecosystem.
          </p>
        </div>
      </div>
    </footer>
  )
}
