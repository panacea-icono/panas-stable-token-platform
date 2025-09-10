'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Wallet, Menu, X, ChevronDown } from 'lucide-react'

interface HeaderProps {
  walletConnected: boolean
  onWalletConnect: () => void
  onWalletDisconnect: () => void
}

export default function Header({ walletConnected, onWalletConnect, onWalletDisconnect }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isWalletMenuOpen, setIsWalletMenuOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Tokens', href: '/tokens' },
    { name: 'Swap', href: '/swap' },
    { name: 'Stake', href: '/stake' },
    { name: 'Docs', href: '/docs' },
  ]

  return (
    <header className="bg-white shadow-panas-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-panas-gradient-primary rounded-panas-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">₿</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-panas-gray-900">PANAS</h1>
                <p className="text-xs text-panas-gray-500">Stable Token Platform</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-panas-gray-700 hover:text-panas-primary font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Wallet Button */}
          <div className="hidden md:flex items-center space-x-4">
            {walletConnected ? (
              <div className="relative">
                <button
                  onClick={() => setIsWalletMenuOpen(!isWalletMenuOpen)}
                  className="flex items-center space-x-2 bg-panas-gradient-primary text-white px-4 py-2 rounded-panas font-medium hover:shadow-panas-md transition-all"
                >
                  <Wallet className="w-4 h-4" />
                  <span>0x1234...5678</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {isWalletMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-panas shadow-panas-lg border border-panas-gray-200 py-1">
                    <button className="w-full text-left px-4 py-2 text-panas-gray-700 hover:bg-panas-gray-50">
                      View Wallet
                    </button>
                    <button className="w-full text-left px-4 py-2 text-panas-gray-700 hover:bg-panas-gray-50">
                      Settings
                    </button>
                    <hr className="my-1" />
                    <button 
                      onClick={onWalletDisconnect}
                      className="w-full text-left px-4 py-2 text-panas-error hover:bg-panas-gray-50"
                    >
                      Disconnect
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onWalletConnect}
                className="flex items-center space-x-2 bg-panas-gradient-primary text-white px-6 py-2 rounded-panas font-medium hover:shadow-panas-md transition-all"
              >
                <Wallet className="w-4 h-4" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-panas-gray-700 hover:text-panas-primary focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-panas-gray-50 rounded-panas-lg mt-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-panas-gray-700 hover:text-panas-primary font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4">
                {walletConnected ? (
                  <div className="space-y-2">
                    <div className="px-3 py-2 bg-panas-gradient-primary text-white rounded-panas">
                      <div className="flex items-center space-x-2">
                        <Wallet className="w-4 h-4" />
                        <span>0x1234...5678</span>
                      </div>
                    </div>
                    <button 
                      onClick={onWalletDisconnect}
                      className="w-full text-left px-3 py-2 text-panas-error font-medium"
                    >
                      Disconnect Wallet
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={onWalletConnect}
                    className="w-full flex items-center justify-center space-x-2 bg-panas-gradient-primary text-white px-6 py-3 rounded-panas font-medium"
                  >
                    <Wallet className="w-4 h-4" />
                    <span>Connect Wallet</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
