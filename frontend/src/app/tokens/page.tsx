'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, ArrowUpDown, Star, TrendingUp, TrendingDown } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LoadingSpinner from '@/components/LoadingSpinner'

interface Token {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  volume24h: number
  marketCap: number
  supply: number
  blockchain: 'solana' | 'algorand'
  category: 'stable' | 'utility' | 'governance'
  icon: string
  color: string
  isFavorite: boolean
}

export default function Tokens() {
  const [tokens, setTokens] = useState<Token[]>([])
  const [filteredTokens, setFilteredTokens] = useState<Token[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBlockchain, setSelectedBlockchain] = useState<'all' | 'solana' | 'algorand'>('all')
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'stable' | 'utility' | 'governance'>('all')
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'change24h' | 'volume24h' | 'marketCap'>('marketCap')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  useEffect(() => {
    loadTokens()
  }, [])

  useEffect(() => {
    filterAndSortTokens()
  }, [tokens, searchTerm, selectedBlockchain, selectedCategory, sortBy, sortOrder])

  const loadTokens = async () => {
    try {
      setLoading(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockTokens: Token[] = [
        {
          id: 'usdc-sol',
          symbol: 'USDC',
          name: 'USD Coin',
          price: 1.00,
          change24h: 0.02,
          volume24h: 1250000000,
          marketCap: 32000000000,
          supply: 32000000000,
          blockchain: 'solana',
          category: 'stable',
          icon: '💵',
          color: 'from-blue-500 to-blue-600',
          isFavorite: false
        },
        {
          id: 'usdc-algo',
          symbol: 'USDC',
          name: 'USD Coin',
          price: 1.00,
          change24h: 0.01,
          volume24h: 850000000,
          marketCap: 32000000000,
          supply: 32000000000,
          blockchain: 'algorand',
          category: 'stable',
          icon: '💵',
          color: 'from-blue-500 to-blue-600',
          isFavorite: true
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
          blockchain: 'solana',
          category: 'stable',
          icon: '🪙',
          color: 'from-green-500 to-green-600',
          isFavorite: false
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
          blockchain: 'solana',
          category: 'stable',
          icon: '🟡',
          color: 'from-yellow-500 to-yellow-600',
          isFavorite: true
        },
        {
          id: 'busd-algo',
          symbol: 'BUSD',
          name: 'Binance USD',
          price: 1.00,
          change24h: 0.00,
          volume24h: 320000000,
          marketCap: 12000000000,
          supply: 12000000000,
          blockchain: 'algorand',
          category: 'stable',
          icon: '🔵',
          color: 'from-cyan-500 to-cyan-600',
          isFavorite: false
        },
        {
          id: 'panas-sol',
          symbol: 'PANAS',
          name: 'PANAS Token',
          price: 0.85,
          change24h: 5.2,
          volume24h: 15000000,
          marketCap: 85000000,
          supply: 100000000,
          blockchain: 'solana',
          category: 'utility',
          icon: '₿',
          color: 'from-purple-500 to-pink-500',
          isFavorite: true
        }
      ]
      
      setTokens(mockTokens)
    } catch (error) {
      console.error('Error loading tokens:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortTokens = () => {
    let filtered = [...tokens]

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(token =>
        token.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        token.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by blockchain
    if (selectedBlockchain !== 'all') {
      filtered = filtered.filter(token => token.blockchain === selectedBlockchain)
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(token => token.category === selectedCategory)
    }

    // Sort tokens
    filtered.sort((a, b) => {
      let aValue: number | string
      let bValue: number | string

      switch (sortBy) {
        case 'name':
          aValue = a.symbol
          bValue = b.symbol
          break
        case 'price':
          aValue = a.price
          bValue = b.price
          break
        case 'change24h':
          aValue = a.change24h
          bValue = b.change24h
          break
        case 'volume24h':
          aValue = a.volume24h
          bValue = b.volume24h
          break
        case 'marketCap':
          aValue = a.marketCap
          bValue = b.marketCap
          break
        default:
          aValue = a.marketCap
          bValue = b.marketCap
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    setFilteredTokens(filtered)
  }

  const toggleFavorite = (tokenId: string) => {
    setTokens(tokens.map(token =>
      token.id === tokenId ? { ...token, isFavorite: !token.isFavorite } : token
    ))
  }

  const formatCurrency = (amount: number) => {
    if (amount >= 1e9) return `$${(amount / 1e9).toFixed(1)}B`
    if (amount >= 1e6) return `$${(amount / 1e6).toFixed(1)}M`
    if (amount >= 1e3) return `$${(amount / 1e3).toFixed(1)}K`
    return `$${amount.toFixed(2)}`
  }

  const formatChange = (change: number) => {
    const isPositive = change >= 0
    return {
      value: `${isPositive ? '+' : ''}${change.toFixed(2)}%`,
      isPositive
    }
  }

  const getBlockchainColor = (blockchain: string) => {
    return blockchain === 'solana' ? 'text-purple-600' : 'text-cyan-600'
  }

  if (loading) {
    return <LoadingSpinner fullScreen text="Loading tokens..." />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header walletConnected={true} onWalletConnect={() => {}} onWalletDisconnect={() => {}} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tokens</h1>
          <p className="text-gray-600">Explore and manage stable tokens across multiple blockchains</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search tokens..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-panas-primary focus:border-transparent"
              />
            </div>

            {/* Blockchain Filter */}
            <select
              value={selectedBlockchain}
              onChange={(e) => setSelectedBlockchain(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-panas-primary focus:border-transparent"
            >
              <option value="all">All Blockchains</option>
              <option value="solana">Solana</option>
              <option value="algorand">Algorand</option>
            </select>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-panas-primary focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="stable">Stable</option>
              <option value="utility">Utility</option>
              <option value="governance">Governance</option>
            </select>

            {/* Sort */}
            <div className="flex space-x-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-panas-primary focus:border-transparent"
              >
                <option value="marketCap">Market Cap</option>
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="change24h">24h Change</option>
                <option value="volume24h">24h Volume</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <ArrowUpDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tokens Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTokens.map((token) => {
            const change = formatChange(token.change24h)
            return (
              <div key={token.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 bg-gradient-to-r ${token.color} rounded-lg flex items-center justify-center text-xl`}>
                        {token.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{token.symbol}</h3>
                        <p className="text-sm text-gray-600">{token.name}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleFavorite(token.id)}
                      className={`p-2 rounded-lg ${
                        token.isFavorite ? 'text-yellow-500 bg-yellow-50' : 'text-gray-400 hover:text-yellow-500'
                      }`}
                    >
                      <Star className={`w-5 h-5 ${token.isFavorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Price and Change */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">{formatCurrency(token.price)}</span>
                      <div className={`flex items-center space-x-1 ${change.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                        {change.isPositive ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span className="text-sm font-medium">{change.value}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Market Cap</span>
                      <span className="text-sm font-medium">{formatCurrency(token.marketCap)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">24h Volume</span>
                      <span className="text-sm font-medium">{formatCurrency(token.volume24h)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Blockchain</span>
                      <span className={`text-sm font-medium ${getBlockchainColor(token.blockchain)}`}>
                        {token.blockchain.charAt(0).toUpperCase() + token.blockchain.slice(1)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <button className="btn btn-primary btn-sm">Trade</button>
                    <button className="btn btn-secondary btn-sm">Stake</button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredTokens.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tokens found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  )
}
