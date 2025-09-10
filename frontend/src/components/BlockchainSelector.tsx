'use client'

import { useState } from 'react'
import { Check, Zap, Shield } from 'lucide-react'

interface BlockchainSelectorProps {
  selectedBlockchain: 'solana' | 'algorand'
  onBlockchainChange: (blockchain: 'solana' | 'algorand') => void
}

export default function BlockchainSelector({ selectedBlockchain, onBlockchainChange }: BlockchainSelectorProps) {
  const blockchains = [
    {
      id: 'solana' as const,
      name: 'Solana',
      description: 'High-performance blockchain with low fees',
      icon: '⚡',
      color: 'from-purple-500 to-pink-500',
      features: [
        '65,000 TPS',
        '$0.00025 avg fee',
        'Sub-second finality',
        'EVM compatible'
      ],
      stats: {
        tps: '65,000',
        fee: '$0.00025',
        finality: '< 1s'
      }
    },
    {
      id: 'algorand' as const,
      name: 'Algorand',
      description: 'Pure proof-of-stake with instant finality',
      icon: '🔒',
      color: 'from-black to-cyan-500',
      features: [
        '1,000 TPS',
        '$0.001 avg fee',
        'Instant finality',
        'Quantum secure'
      ],
      stats: {
        tps: '1,000',
        fee: '$0.001',
        finality: 'Instant'
      }
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {blockchains.map((blockchain) => (
        <div
          key={blockchain.id}
          className={`relative cursor-pointer transition-all duration-300 ${
            selectedBlockchain === blockchain.id
              ? 'ring-2 ring-panas-primary ring-offset-2'
              : 'hover:shadow-panas-lg'
          }`}
          onClick={() => onBlockchainChange(blockchain.id)}
        >
          <div className="card h-full">
            {/* Selection Indicator */}
            {selectedBlockchain === blockchain.id && (
              <div className="absolute top-4 right-4 w-6 h-6 bg-panas-primary rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}

            {/* Header */}
            <div className="flex items-center space-x-4 mb-6">
              <div className={`w-16 h-16 bg-gradient-to-r ${blockchain.color} rounded-panas-lg flex items-center justify-center text-2xl`}>
                {blockchain.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-panas-gray-900">{blockchain.name}</h3>
                <p className="text-panas-gray-600">{blockchain.description}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-lg font-bold text-panas-gray-900">{blockchain.stats.tps}</div>
                <div className="text-sm text-panas-gray-600">TPS</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-panas-gray-900">{blockchain.stats.fee}</div>
                <div className="text-sm text-panas-gray-600">Avg Fee</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-panas-gray-900">{blockchain.stats.finality}</div>
                <div className="text-sm text-panas-gray-600">Finality</div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-2">
              <h4 className="font-semibold text-panas-gray-900 mb-3">Key Features</h4>
              {blockchain.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-panas-primary rounded-full"></div>
                  <span className="text-sm text-panas-gray-600">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="mt-6">
              <button
                className={`w-full py-3 px-4 rounded-panas font-medium transition-all ${
                  selectedBlockchain === blockchain.id
                    ? 'bg-panas-gradient-primary text-white'
                    : 'bg-panas-gray-100 text-panas-gray-700 hover:bg-panas-gray-200'
                }`}
              >
                {selectedBlockchain === blockchain.id ? 'Selected' : 'Select Blockchain'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
