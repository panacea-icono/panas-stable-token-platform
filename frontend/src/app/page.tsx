'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import TokenDashboard from '@/components/TokenDashboard'
import BlockchainSelector from '@/components/BlockchainSelector'
import Features from '@/components/Features'
import Footer from '@/components/Footer'
import LoadingSpinner from '@/components/LoadingSpinner'
import { Toaster } from 'react-hot-toast'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedBlockchain, setSelectedBlockchain] = useState<'solana' | 'algorand'>('solana')
  const [tokens, setTokens] = useState([])
  const [walletConnected, setWalletConnected] = useState(false)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-panas-gray-50 to-panas-gray-100">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      <Header 
        walletConnected={walletConnected}
        onWalletConnect={() => setWalletConnected(true)}
        onWalletDisconnect={() => setWalletConnected(false)}
      />
      
      <main>
        <Hero />
        
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-panas-gray-900 mb-4">
                Choose Your Blockchain
              </h2>
              <p className="text-xl text-panas-gray-600 max-w-3xl mx-auto">
                Select between Solana or Algorand to manage your stable tokens
              </p>
            </div>
            
            <BlockchainSelector
              selectedBlockchain={selectedBlockchain}
              onBlockchainChange={setSelectedBlockchain}
            />
          </div>
        </section>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <TokenDashboard
              blockchain={selectedBlockchain}
              walletConnected={walletConnected}
            />
          </div>
        </section>

        <Features />
      </main>
      
      <Footer />
    </div>
  )
}