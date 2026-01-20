import { Link } from 'react-router-dom'
import { Heart, Clock, Target, Users } from 'lucide-react'

interface Campaign {
  id: number
  title: string
  status: 'active' | 'funded' | 'completed'
  category: string
  raised: number
  goal: number
  donors: number
  endTime: string
  description: string
}

const campaigns: Campaign[] = [
  {
    id: 1,
    title: 'Emergency Medical Supplies for Tehran',
    status: 'active',
    category: 'Medical Aid',
    raised: 45000,
    goal: 100000,
    donors: 234,
    endTime: '14d remaining',
    description: 'Providing critical medical supplies to hospitals facing shortages.',
  },
  {
    id: 2,
    title: 'Refugee Housing in Ankara',
    status: 'active',
    category: 'Refugee Support',
    raised: 28000,
    goal: 50000,
    donors: 156,
    endTime: '21d remaining',
    description: 'Temporary housing assistance for displaced families.',
  },
  {
    id: 3,
    title: 'Mental Health Support Network',
    status: 'active',
    category: 'Health',
    raised: 12000,
    goal: 30000,
    donors: 89,
    endTime: '30d remaining',
    description: 'Funding remote mental health services for diaspora communities.',
  },
  {
    id: 4,
    title: 'Winter Emergency Relief',
    status: 'funded',
    category: 'Crisis Response',
    raised: 75000,
    goal: 75000,
    donors: 412,
    endTime: 'Funded',
    description: 'Heating and winter supplies for vulnerable families.',
  },
]

const statusConfig = {
  active: { color: 'text-blue-400', bg: 'bg-blue-400/10', label: 'Active' },
  funded: { color: 'text-green-400', bg: 'bg-green-400/10', label: 'Funded' },
  completed: { color: 'text-white/40', bg: 'bg-white/10', label: 'Completed' },
}

export function Campaigns() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="gradient-text">Active Campaigns</span>
              </h1>
              <p className="text-white/60">
                Support specific humanitarian initiatives with direct impact.
              </p>
            </div>
            <Link
              to="/donate"
              className="hidden md:inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90"
            >
              Donate Now
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">4</p>
              <p className="text-sm text-white/60">Total Campaigns</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold text-blue-400">3</p>
              <p className="text-sm text-white/60">Active</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold text-green-400">$160K</p>
              <p className="text-sm text-white/60">Total Raised</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold text-pars-gold">891</p>
              <p className="text-sm text-white/60">Donors</p>
            </div>
          </div>

          {/* Campaign List */}
          <div className="space-y-4">
            {campaigns.map((campaign) => {
              const config = statusConfig[campaign.status]
              const progress = (campaign.raised / campaign.goal) * 100

              return (
                <div key={campaign.id} className="glass-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${config.bg} ${config.color}`}>
                          {config.label}
                        </span>
                        <span className="text-xs text-white/40">{campaign.category}</span>
                      </div>
                      <h3 className="text-lg font-semibold">{campaign.title}</h3>
                      <p className="text-white/60 text-sm mt-1">{campaign.description}</p>
                    </div>
                    <div className="flex items-center gap-1 text-white/60 text-sm">
                      <Clock className="w-4 h-4" />
                      {campaign.endTime}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="flex items-center gap-1">
                        <Target className="w-4 h-4 text-pars-gold" />
                        ${(campaign.raised / 1000).toFixed(0)}K raised
                      </span>
                      <span className="text-white/60">
                        Goal: ${(campaign.goal / 1000).toFixed(0)}K
                      </span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pars-gold to-pars-bronze rounded-full"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-white/60 text-sm">
                      <Users className="w-4 h-4" />
                      {campaign.donors} donors
                    </div>
                    {campaign.status === 'active' && (
                      <Link
                        to="/donate"
                        className="px-4 py-2 bg-pars-gold/10 text-pars-gold rounded-lg hover:bg-pars-gold/20 transition-colors flex items-center gap-2"
                      >
                        <Heart className="w-4 h-4" />
                        Contribute
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
