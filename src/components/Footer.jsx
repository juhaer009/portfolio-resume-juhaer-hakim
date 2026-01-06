import React from 'react'
import { Mail, Github, Linkedin } from 'lucide-react'

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/juhaer009', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/juhaer-hakim', label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-background-light dark:bg-terminal-dark py-12 border-t border-gray-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Juhaer Hakim
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
          Designed with love, all rights reserved for Juhaer Hakim.
        </p>
        
        <div className="flex space-x-6">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="bg-white dark:bg-white text-gray-900 p-2 rounded-full hover:bg-gray-200 transition-colors"
              aria-label={link.label}
            >
              <link.icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer