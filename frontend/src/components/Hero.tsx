'use client'

import { ArrowRight, Shield, Zap, Globe } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-panas-primary via-panas-secondary to-panas-accent text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            PANAS Stable Token Platform
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto animate-fade-in">
            The first <span className="font-bold text-yellow-300">multi-blockchain</span> stable token platform 
            supporting both <span className="font-bold text-purple-300">Solana</span> and <span className="font-bold text-cyan-300">Algorand</span>
          </p>
          <p className="text-lg mb-12 text-blue-200 max-w-4xl mx-auto animate-fade-in">
            Buy, sell, swap, and stake stable tokens across multiple blockchains with enterprise-grade security, 
            lightning-fast transactions, and institutional-grade infrastructure.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in">
            <button className="bg-white text-panas-primary px-8 py-4 rounded-panas-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-panas-xl flex items-center space-x-2">
              <span>Start Trading</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-panas-lg font-bold text-lg hover:bg-white hover:text-panas-primary transition-all duration-200">
              View Documentation
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-fade-in">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">$2.5B+</div>
              <div className="text-blue-200">Total Value Locked</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">50K+</div>
              <div className="text-blue-200">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">99.9%</div>
              <div className="text-blue-200">Uptime</div>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-panas-lg p-6 text-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-panas-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-2">Enterprise Security</h3>
              <p className="text-sm text-blue-200">Bank-grade security with multi-signature wallets and audit trails</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-panas-lg p-6 text-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-panas-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-2">Lightning Fast</h3>
              <p className="text-sm text-blue-200">Sub-second transactions with minimal fees</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-panas-lg p-6 text-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-panas-lg flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-2">Multi-Chain</h3>
              <p className="text-sm text-blue-200">Seamless cross-chain operations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
