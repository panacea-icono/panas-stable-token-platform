'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react'

interface TokenDashboardProps {
  blockchain: 'solana' | 'algorand'
  walletConnected: boolean
}

interface Token {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  volume24h: number
  marketCap: number
  supply: number
  icon: string
  color: string
}

export default function TokenDashboard({ blockchain, walletConnected }: TokenDashboardProps) {
  const [tokens, setTokens] = useState<Token[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  // Mock data - In production, this would come from an API
  const mockTokens: Record<'solana' | 'algorand', Token[]> = {
    solana: [
      {
        id: 'usdc-sol',
        symbol: 'USDC',
        name: 'USD Coin',
        price: 1.00,
        change24h: 0.02,
        volume24h: 1250000000,
        marketCap: 32000000000,
        supply: 32000000000,
        icon: '💵',
        color: 'from-blue-500 to-blue-600'
      },
      {
        id: 'usdt-sol',
        symbol: 'USDT',
        name: 'Tether USD',
        price: 1.00,
        change24h: -0.01,
        volume24h: 2100000000,
        marketCap: 85000000000,
        supply: 85000000000,
        icon: '🪙',
        color: 'from-green-500 to-green-600'
      },
      {
        id: 'dai-sol',
        symbol: 'DAI',
        name: 'Dai Stablecoin',
        price: 1.00,
        change24h: 0.01,
        volume24h: 450000000,
        marketCap: 5500000000,
        supply: 5500000000,
        icon: '🟡',
        color: 'from-yellow-500 to-yellow-600'
      }
    ],
    algorand: [
      {
        id: 'usdc-algo',
        symbol: 'USDC',
        name: 'USD Coin',
        price: 1.00,
        change24h: 0.01,
        volume24h: 850000000,
        marketCap: 32000000000,
        supply: 32000000000,
        icon: '💵',
        color: 'from-blue-500 to-blue-600'
      },
      {
        id: 'usdt-algo',
        symbol: 'USDT',
        name: 'Tether USD',
        price: 1.00,
        change24h: -0.02,
        volume24h: 1200000000,
        marketCap: 85000000000,
        supply: 85000000000,
        icon: '🪙',
        color: 'from-green-500 to-green-600'
      },
      {
        id: 'algo-usdc',
        symbol: 'ALGO-USDC',
        name: 'Algorand USD Coin',
        price: 1.00,
        change24h: 0.00,
        volume24h: 250000000,
        marketCap: 1200000000,
        supply: 1200000000,
        icon: '🔷',
        color: 'from-cyan-500 to-cyan-600'
      }
    ]
  }

  useEffect(() => {
    loadTokens()
  }, [blockchain])

  const loadTokens = async () => {
    setLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setTokens(mockTokens[blockchain])
    setLoading(false)
  }

  const refreshTokens = async () => {
    setRefreshing(true)
    await loadTokens()
    setRefreshing(false)
  }

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(1)}M`
    if (num >= 1e3) return `$${(num / 1e3).toFixed(1)}K`
    return `$${num.toFixed(2)}`
  }

  const formatChange = (change: number) => {
    const isPositive = change >= 0
    return {
      value: `${isPositive ? '+' : ''}${change.toFixed(2)}%`,
      isPositive
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <RefreshCw className="w-8 h-8 animate-spin mx-auto text-panas-primary mb-4" />
        <p className="text-panas-gray-600">Loading tokens...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-panas-gray-900">
            {blockchain.charAt(0).toUpperCase() + blockchain.slice(1)} Stable Tokens
          </h2>
          <p className="text-panas-gray-600 mt-2">
            Manage your stable tokens on {blockchain} blockchain
          </p>
        </div>
        <button
          onClick={refreshTokens}
          disabled={refreshing}
          className="flex items-center space-x-2 bg-panas-gray-100 hover:bg-panas-gray-200 text-panas-gray-700 px-4 py-2 rounded-panas transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Wallet Connection Alert */}
      {!walletConnected && (
        <div className="bg-panas-warning bg-opacity-10 border border-panas-warning border-opacity-20 rounded-panas-lg p-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-panas-warning rounded-full"></div>
            <span className="text-panas-warning-dark font-medium">
              Connect your wallet to start trading
            </span>
          </div>
        </div>
      )}

      {/* Tokens Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tokens.map((token) => {
          const change = formatChange(token.change24h)
          return (
            <div key={token.id} className="card hover:shadow-panas-lg transition-all duration-300">
              {/* Token Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 bg-gradient-to-r ${token.color} rounded-panas-lg flex items-center justify-center text-xl`}>
                    {token.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-panas-gray-900">{token.symbol}</h3>
                    <p className="text-sm text-panas-gray-600">{token.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-panas-gray-900">
                    ${token.price.toFixed(2)}
                  </div>
                  <div className={`flex items-center space-x-1 ${change.isPositive ? 'text-panas-success' : 'text-panas-error'}`}>
                    {change.isPositive ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    <span className="text-sm font-medium">{change.value}</span>
                  </div>
                </div>
              </div>

              {/* Token Stats */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-panas-gray-600">Market Cap</span>
                  <span className="font-medium">{formatNumber(token.marketCap)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-panas-gray-600">24h Volume</span>
                  <span className="font-medium">{formatNumber(token.volume24h)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-panas-gray-600">Supply</span>
                  <span className="font-medium">{formatNumber(token.supply)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button className="btn btn-primary btn-sm">
                  Buy
                </button>
                <button className="btn btn-secondary btn-sm">
                  Sell
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Blockchain Info */}
      <div className="bg-panas-gray-50 rounded-panas-lg p-6">
        <h3 className="font-bold text-panas-gray-900 mb-4">
          {blockchain.charAt(0).toUpperCase() + blockchain.slice(1)} Network Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-panas-primary">
              {blockchain === 'solana' ? '65,000' : '1,000'}
            </div>
            <div className="text-sm text-panas-gray-600">Transactions per second</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-panas-primary">
              {blockchain === 'solana' ? '$0.00025' : '$0.001'}
            </div>
            <div className="text-sm text-panas-gray-600">Average transaction fee</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-panas-primary">
              {blockchain === 'solana' ? '< 1s' : 'Instant'}
            </div>
            <div className="text-sm text-panas-gray-600">Finality time</div>
          </div>
        </div>
      </div>
    </div>
  )
}
