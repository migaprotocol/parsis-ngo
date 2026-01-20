import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet, arbitrum, base, polygon } from 'wagmi/chains'

// Lux Network chain configuration
const lux = {
  id: 7777,
  name: 'Lux Network',
  nativeCurrency: { name: 'LUX', symbol: 'LUX', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://api.lux.network'] },
  },
  blockExplorers: {
    default: { name: 'Lux Explorer', url: 'https://explore.lux.network' },
  },
} as const

export const wagmiConfig = getDefaultConfig({
  appName: 'PARSIS Humanitarian Aid',
  projectId: process.env.VITE_WALLET_CONNECT_PROJECT_ID || 'parsis-aid',
  chains: [mainnet, arbitrum, base, polygon, lux],
  ssr: false,
})

// Contract addresses
export const CONTRACTS = {
  mainnet: {
    PARSIS_FUND: '0x0000000000000000000000000000000000000000', // TODO: Deploy
  },
  arbitrum: {
    PARSIS_FUND: '0x0000000000000000000000000000000000000000',
  },
  base: {
    PARSIS_FUND: '0x0000000000000000000000000000000000000000',
  },
  polygon: {
    PARSIS_FUND: '0x0000000000000000000000000000000000000000',
  },
  lux: {
    PARSIS_FUND: '0x0000000000000000000000000000000000000000',
  },
} as const
