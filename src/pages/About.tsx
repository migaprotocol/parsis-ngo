import { ExternalLink, Shield, Eye, Heart, Globe } from 'lucide-react'

const values = [
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'Recipients identities are protected through shielded transactions on Lux T-Chain.',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description: 'Every donation is tracked on-chain. Anyone can verify where funds go.',
  },
  {
    icon: Heart,
    title: 'Zero Overhead',
    description: '100% of donations go directly to aid. No administrative fees taken.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Local chapters worldwide verify needs and coordinate distribution.',
  },
]

const team = [
  {
    name: 'Advisory Board',
    role: 'Governance',
    description: 'Elected by PARS token holders to oversee humanitarian operations.',
  },
  {
    name: 'Chapter Leads',
    role: 'Operations',
    description: 'Local coordinators who verify needs and manage aid distribution.',
  },
  {
    name: 'Technical Team',
    role: 'Development',
    description: 'Building and maintaining the privacy-preserving aid infrastructure.',
  },
]

export function About() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">About PARSIS</span>
          </h1>
          <p className="text-white/60 mb-12">
            PARSIS is the humanitarian aid arm of the MIGA Protocol, dedicated to supporting
            Persians in crisis through transparent, privacy-preserving channels.
          </p>

          {/* Mission */}
          <div className="glass-card p-8 mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-white/70 mb-6">
              To provide rapid, transparent humanitarian assistance to Persians facing crisis
              situations, while protecting recipient privacy and ensuring donor funds reach
              those in need without administrative overhead.
            </p>
            <p className="text-white/70">
              We believe that humanitarian aid should be accountable, efficient, and respectful
              of the dignity and privacy of those we serve.
            </p>
          </div>

          {/* Values */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value) => (
                <div key={value.title} className="glass-card p-6">
                  <value.icon className="w-10 h-10 text-pars-gold mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-white/60">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How We Work */}
          <div className="glass-card p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">How We Work</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-pars-gold mb-2">1. Need Identification</h3>
                <p className="text-white/70">
                  Local chapter coordinators work with partner organizations to identify
                  individuals and families in crisis situations requiring immediate assistance.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">2. Verification</h3>
                <p className="text-white/70">
                  Each case is verified by multiple chapter members and cross-referenced
                  with partner NGO data to ensure legitimacy and prevent fraud.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">3. Privacy-Preserving Distribution</h3>
                <p className="text-white/70">
                  Aid is distributed through shielded transactions on Lux T-Chain, ensuring
                  that recipient identities remain private while donation flows remain transparent.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-pars-gold mb-2">4. Impact Reporting</h3>
                <p className="text-white/70">
                  Aggregated impact reports are published regularly, showing outcomes without
                  compromising individual privacy.
                </p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Organization Structure</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {team.map((member) => (
                <div key={member.name} className="glass-card p-6 text-center">
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-pars-gold text-sm mb-3">{member.role}</p>
                  <p className="text-white/60 text-sm">{member.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">Learn More</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <a
                href="https://migaprotocol.xyz/whitepaper"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-white/10 rounded-lg hover:border-pars-gold/30 transition-colors"
              >
                <div>
                  <h3 className="font-semibold">MIGA Whitepaper</h3>
                  <p className="text-white/60 text-sm">Technical documentation</p>
                </div>
                <ExternalLink className="w-5 h-5 text-white/40" />
              </a>

              <a
                href="https://pars.ngo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-white/10 rounded-lg hover:border-pars-gold/30 transition-colors"
              >
                <div>
                  <h3 className="font-semibold">PARS Governance</h3>
                  <p className="text-white/60 text-sm">Participate in decisions</p>
                </div>
                <ExternalLink className="w-5 h-5 text-white/40" />
              </a>

              <a
                href="https://miga.us.org"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-white/10 rounded-lg hover:border-pars-gold/30 transition-colors"
              >
                <div>
                  <h3 className="font-semibold">MIGA Foundation</h3>
                  <p className="text-white/60 text-sm">About the foundation</p>
                </div>
                <ExternalLink className="w-5 h-5 text-white/40" />
              </a>

              <a
                href="https://github.com/migaprotocol"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-white/10 rounded-lg hover:border-pars-gold/30 transition-colors"
              >
                <div>
                  <h3 className="font-semibold">GitHub</h3>
                  <p className="text-white/60 text-sm">Open source code</p>
                </div>
                <ExternalLink className="w-5 h-5 text-white/40" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
