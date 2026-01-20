import { Shield, Heart, Home, Stethoscope, Scale, BookOpen, Globe, Users, Building, Truck } from 'lucide-react'

const partners = [
  {
    symbol: 'IRCS',
    name: 'Iranian Red Crescent Society',
    icon: Heart,
    type: 'Medical',
    description: 'Emergency medical response and disaster relief coordination.',
    region: 'Iran',
    status: 'Active',
  },
  {
    symbol: 'UNHCR',
    name: 'UN Refugee Agency',
    icon: Home,
    type: 'Refugee Support',
    description: 'International refugee protection and resettlement assistance.',
    region: 'Global',
    status: 'Active',
  },
  {
    symbol: 'MSF',
    name: 'Doctors Without Borders',
    icon: Stethoscope,
    type: 'Medical',
    description: 'Medical humanitarian aid in conflict and crisis zones.',
    region: 'Global',
    status: 'Active',
  },
  {
    symbol: 'IRC',
    name: 'International Rescue Committee',
    icon: Shield,
    type: 'Crisis Response',
    description: 'Emergency response and refugee support services.',
    region: 'Middle East',
    status: 'Active',
  },
  {
    symbol: 'HRW',
    name: 'Human Rights Watch',
    icon: Scale,
    type: 'Advocacy',
    description: 'Human rights monitoring and advocacy support.',
    region: 'Global',
    status: 'Active',
  },
  {
    symbol: 'PEN',
    name: 'PEN International',
    icon: BookOpen,
    type: 'Cultural',
    description: 'Protecting writers and promoting freedom of expression.',
    region: 'Global',
    status: 'Active',
  },
  {
    symbol: 'HIAS',
    name: 'HIAS Refugee Support',
    icon: Globe,
    type: 'Refugee Support',
    description: 'Refugee resettlement and integration services.',
    region: 'Americas',
    status: 'Active',
  },
  {
    symbol: 'IAWF',
    name: 'Iranian American Women Foundation',
    icon: Users,
    type: 'Community',
    description: 'Empowering Iranian women through education and support.',
    region: 'North America',
    status: 'Active',
  },
  {
    symbol: 'NIAC',
    name: 'National Iranian American Council',
    icon: Building,
    type: 'Advocacy',
    description: 'Civic engagement and community advocacy.',
    region: 'North America',
    status: 'Active',
  },
  {
    symbol: 'WFP',
    name: 'World Food Programme',
    icon: Truck,
    type: 'Humanitarian',
    description: 'Food assistance in emergencies and crisis situations.',
    region: 'Global',
    status: 'Pending',
  },
]

export function Partners() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Partner Organizations</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              PARSIS works with established humanitarian organizations to verify needs
              and coordinate aid distribution on the ground.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {partners.map((partner) => (
              <div key={partner.symbol} className="glass-card p-6 hover:border-pars-gold/30 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pars-gold/20 to-pars-bronze/20 flex items-center justify-center flex-shrink-0">
                    <partner.icon className="w-6 h-6 text-pars-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{partner.symbol}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        partner.status === 'Active'
                          ? 'bg-green-400/10 text-green-400'
                          : 'bg-yellow-400/10 text-yellow-400'
                      }`}>
                        {partner.status}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm mb-2">{partner.name}</p>
                    <p className="text-white/60 text-sm mb-4">{partner.description}</p>
                    <div className="flex gap-4 text-sm">
                      <div>
                        <span className="text-white/40">Type: </span>
                        <span className="text-pars-gold">{partner.type}</span>
                      </div>
                      <div>
                        <span className="text-white/40">Region: </span>
                        <span>{partner.region}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Become a Partner */}
          <div className="mt-12 p-8 border border-pars-gold/20 rounded-lg bg-pars-gold/5 text-center">
            <h2 className="text-2xl font-bold mb-4">Become a Partner</h2>
            <p className="text-white/60 mb-6 max-w-xl mx-auto">
              Are you an organization working to support Persians in need? Partner with PARSIS
              to access transparent funding and coordinate humanitarian efforts.
            </p>
            <a
              href="mailto:partners@parsis.ngo"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
