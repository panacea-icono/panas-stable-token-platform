'use client'

import Link from 'next/link'
import { Twitter, Github, Discord, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const navigation = {
    platform: [
      { name: 'Dashboard', href: '/dashboard' },
      { name: 'Tokens', href: '/tokens' },
      { name: 'Swap', href: '/swap' },
      { name: 'Stake', href: '/stake' },
      { name: 'Analytics', href: '/analytics' },
    ],
    resources: [
      { name: 'Documentation', href: '/docs' },
      { name: 'API Reference', href: '/api' },
      { name: 'Tutorials', href: '/tutorials' },
      { name: 'Blog', href: '/blog' },
      { name: 'Support', href: '/support' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Partners', href: '/partners' },
      { name: 'Contact', href: '/contact' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Security', href: '/security' },
      { name: 'Compliance', href: '/compliance' },
    ],
  }

  const socialLinks = [
    { name: 'Twitter', href: 'https://twitter.com/panas_token', icon: Twitter },
    { name: 'GitHub', href: 'https://github.com/panas-token', icon: Github },
    { name: 'Discord', href: 'https://discord.gg/panas', icon: Discord },
    { name: 'LinkedIn', href: 'https://linkedin.com/company/panas-token', icon: Linkedin },
    { name: 'Email', href: 'mailto:hello@panas.app', icon: Mail },
  ]

  return (
    <footer className="bg-panas-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-panas-gradient-primary rounded-panas-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">₿</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">PANAS</h3>
                <p className="text-sm text-panas-gray-400">Stable Token Platform</p>
              </div>
            </div>
            <p className="text-panas-gray-400 mb-6 max-w-md">
              The first multi-blockchain stable token platform supporting both Solana and Algorand. 
              Enterprise-grade security, lightning-fast transactions, and institutional infrastructure.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-panas-gray-400 hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Platform</h4>
            <ul className="space-y-2">
              {navigation.platform.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-panas-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-panas-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-panas-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-panas-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-panas-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-panas-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Panacea Icono S.A. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-panas-gray-400">
              <span>Built with ❤️ for the future of finance</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-panas-success rounded-full"></div>
                <span>All systems operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
