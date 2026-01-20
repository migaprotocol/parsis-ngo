import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Heart, Users, Globe, Siren, Home as HomeIcon } from 'lucide-react'

const stats = [
  { label: 'Aid Distributed', value: '$0', change: '--' },
  { label: 'People Helped', value: '0', change: '--' },
  { label: 'Active Campaigns', value: '0', change: '--' },
  { label: 'Partner NGOs', value: '10', change: 'All active' },
]

const features = [
  {
    icon: Siren,
    title: 'Crisis Response',
    description: 'Rapid deployment of emergency aid within 24-48 hours to areas affected by natural disasters or conflict.',
  },
  {
    icon: HomeIcon,
    title: 'Refugee Support',
    description: 'Housing assistance, legal aid, and integration support for displaced Persians seeking safety.',
  },
  {
    icon: Heart,
    title: 'Medical Aid',
    description: 'Emergency medical supplies, mental health services, and healthcare access for those in need.',
  },
  {
    icon: Shield,
    title: 'Privacy-Preserving',
    description: 'Protect recipient identities with shielded transactions on Lux T-Chain. Aid reaches people, not surveillance.',
  },
  {
    icon: Users,
    title: 'Community Chapters',
    description: 'Local chapters worldwide coordinate on-the-ground support and verify aid distribution.',
  },
  {
    icon: Globe,
    title: 'Transparent Tracking',
    description: 'Every donation tracked on-chain. See exactly where funds go with full public accountability.',
  },
]

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pars-gold/10 border border-pars-gold/20 mb-8">
            <span className="text-pars-gold text-sm font-medium">Humanitarian Aid Network</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Aid Where It's Needed</span>
          </h1>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
            Delivering humanitarian assistance to Persians in crisis through transparent,
            privacy-preserving channels.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Donate Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/campaigns"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 transition-colors"
            >
              View Campaigns
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
                <p className="text-pars-gold text-xs mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              How PARSIS Works
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="w-12 h-12 rounded-full bg-pars-gold/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-pars-gold font-bold text-xl">1</span>
                </div>
                <p className="text-pars-gold font-semibold mb-2">Donate</p>
                <p className="text-white/70 text-sm">
                  Contribute crypto or fiat. 100% of donations go directly to aid.
                </p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-pars-gold/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-pars-gold font-bold text-xl">2</span>
                </div>
                <p className="text-pars-gold font-semibold mb-2">Verify</p>
                <p className="text-white/70 text-sm">
                  Local chapters verify needs and coordinate distribution.
                </p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-pars-gold/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-pars-gold font-bold text-xl">3</span>
                </div>
                <p className="text-pars-gold font-semibold mb-2">Deliver</p>
                <p className="text-white/70 text-sm">
                  Aid reaches recipients privately and securely via shielded channels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Our Mission</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6">
                <feature.icon className="w-10 h-10 text-pars-gold mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to make a difference?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Every donation helps Persians in crisis. Connect your wallet or donate
            directly to active campaigns.
          </p>
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity glow-gold"
          >
            Start Helping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
