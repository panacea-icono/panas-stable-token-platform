'use client'

import { Shield, Zap, Globe, Lock, BarChart3, Users } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with multi-signature wallets, hardware security modules, and comprehensive audit trails.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Sub-second transaction finality with minimal fees across both Solana and Algorand networks.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Globe,
      title: 'Multi-Chain Support',
      description: 'Seamlessly operate across multiple blockchains with unified interface and cross-chain capabilities.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lock,
      title: 'Regulatory Compliance',
      description: 'Built with compliance in mind, supporting KYC/AML requirements and regulatory frameworks.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Real-time market data, portfolio tracking, and comprehensive reporting tools.',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Users,
      title: 'Institutional Grade',
      description: 'Designed for institutions with advanced features like custody, staking, and yield farming.',
      color: 'from-red-500 to-pink-500'
    }
  ]

  return (
    <section className="py-20 px-4 bg-panas-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-panas-gray-900 mb-4">
            Why Choose PANAS?
          </h2>
          <p className="text-xl text-panas-gray-600 max-w-3xl mx-auto">
            The most advanced stable token platform with enterprise-grade security, 
            lightning-fast transactions, and multi-chain support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card hover:shadow-panas-xl transition-all duration-300 group">
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-panas-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-panas-gray-900 mb-4">{feature.title}</h3>
              <p className="text-panas-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-panas-gradient-primary rounded-panas-xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Join thousands of users already trading stable tokens on the most advanced platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-panas-primary px-8 py-4 rounded-panas-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200">
                Start Trading Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-panas-lg font-bold text-lg hover:bg-white hover:text-panas-primary transition-all duration-200">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
