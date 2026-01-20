import { useState } from 'react'
import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Heart, DollarSign, Shield, Info } from 'lucide-react'
import { formatNumber } from '@/lib/utils'

const presetAmounts = [25, 50, 100, 250, 500, 1000]

export function Donate() {
  const { isConnected } = useAccount()
  const [amount, setAmount] = useState('')
  const [selectedCampaign, setSelectedCampaign] = useState('general')

  const amountNum = parseFloat(amount) || 0

  const campaigns = [
    { id: 'general', name: 'General Fund', description: 'Distributed across all active campaigns' },
    { id: 'medical', name: 'Emergency Medical Aid', description: 'Medical supplies and healthcare access' },
    { id: 'refugee', name: 'Refugee Support', description: 'Housing and integration assistance' },
    { id: 'crisis', name: 'Crisis Response', description: 'Rapid deployment emergency aid' },
  ]

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Donate to PARSIS</span>
          </h1>
          <p className="text-white/60 mb-8">
            100% of your donation goes directly to humanitarian aid. No admin fees.
          </p>

          {!isConnected ? (
            <div className="glass-card p-12 text-center">
              <Heart className="w-12 h-12 text-pars-gold mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-4">Connect Your Wallet</h2>
              <p className="text-white/60 mb-6">
                Connect your EVM wallet to donate crypto directly to aid campaigns.
              </p>
              <ConnectButton />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Campaign Selection */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pars-gold" />
                  Select Campaign
                </h2>

                <div className="space-y-3">
                  {campaigns.map((campaign) => (
                    <button
                      key={campaign.id}
                      onClick={() => setSelectedCampaign(campaign.id)}
                      className={`w-full p-4 rounded-lg border text-left transition-all ${
                        selectedCampaign === campaign.id
                          ? 'border-pars-gold bg-pars-gold/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <p className="font-semibold">{campaign.name}</p>
                      <p className="text-sm text-white/60">{campaign.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Input */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-pars-gold" />
                  Donation Amount
                </h2>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  {presetAmounts.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setAmount(preset.toString())}
                      className={`py-3 rounded-lg border transition-all ${
                        amount === preset.toString()
                          ? 'border-pars-gold bg-pars-gold/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter custom amount"
                    className="w-full bg-pars-deep border border-white/10 rounded-lg pl-8 pr-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-pars-gold"
                  />
                </div>

                <div className="mt-4 p-3 bg-pars-gold/10 rounded-lg flex items-start gap-2">
                  <Info className="w-4 h-4 text-pars-gold mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-white/70">
                    Donations are converted to stablecoins and distributed via privacy-preserving
                    channels on Lux T-Chain to protect recipient identities.
                  </p>
                </div>
              </div>

              {/* Summary */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-pars-gold" />
                  Donation Summary
                </h2>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-white/60">Campaign</span>
                    <span>{campaigns.find(c => c.id === selectedCampaign)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Amount</span>
                    <span>${formatNumber(amountNum)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Platform fee</span>
                    <span className="text-green-400">$0 (0%)</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-white/60">Total to aid</span>
                    <span className="text-xl font-bold gradient-text">${formatNumber(amountNum)}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={amountNum === 0}
                className="w-full py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {amountNum === 0 ? 'Enter Amount' : `Donate $${formatNumber(amountNum)}`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
