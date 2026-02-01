'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // TODO: Connect to your backend/form service
    // For now, just simulate submission
    console.log('Early bird signup:', { email, company })
    
    setIsSubmitted(true)
    setEmail('')
    setCompany('')
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <main className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className={`relative z-20 border-b border-slate-800/50 backdrop-blur-sm transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-slate-950 font-display font-black text-xl">N</span>
              </div>
              <span className="font-display font-black text-2xl text-gradient">NIMOPA</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-slate-400 hover:text-teal-400 transition-colors">Features</a>
              <a href="#how-it-works" className="text-slate-400 hover:text-teal-400 transition-colors">How It Works</a>
              <a href="#early-access" className="text-slate-400 hover:text-teal-400 transition-colors">Early Access</a>
            </div>
            
            <a 
              href="#early-access"
              className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 hover:-translate-y-0.5"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-8 backdrop-blur-sm">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              <span className="text-sm text-teal-400 font-medium">Now Accepting Early Bird Sign-ups</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight">
              <span className="text-white">Tokenize Assets</span>
              <br />
              <span className="text-gradient glow">In 5 Minutes</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl sm:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              The only end-to-end platform combining smart contracts, compliance, payments, 
              custody, and marketplace liquidity. <span className="text-teal-400 font-semibold">90% cost reduction.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <a 
                href="#early-access"
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                Get Early Bird Access
              </a>
              <a 
                href="#how-it-works"
                className="px-8 py-4 bg-slate-800/50 border border-slate-700 text-white rounded-lg font-bold text-lg hover:bg-slate-800 hover:border-teal-500/50 transition-all duration-300 backdrop-blur-sm"
              >
                See How It Works
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm hover:border-teal-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-4xl font-display font-black text-gradient mb-2">£16T</div>
                <div className="text-slate-400">Market Opportunity</div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm hover:border-teal-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-4xl font-display font-black text-gradient mb-2">5 Min</div>
                <div className="text-slate-400">Deployment Time</div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm hover:border-teal-500/50 transition-all duration-300 hover:scale-105">
                <div className="text-4xl font-display font-black text-gradient mb-2">90%</div>
                <div className="text-slate-400">Cost Reduction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-4xl sm:text-5xl mb-4 text-white">
              The Problem Is <span className="text-gradient">Clear</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Asset tokenization promises revolutionary benefits, but current solutions lock out 99% of businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { stat: '3-6 Months', desc: 'Typical deployment time' },
              { stat: '£50K-£250K', desc: 'Upfront costs required' },
              { stat: '5-7 Vendors', desc: 'Complex integration needed' },
              { stat: '99%', desc: 'Businesses locked out' },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="bg-slate-800/30 border border-red-900/30 rounded-xl p-8 backdrop-blur-sm hover:border-red-500/50 transition-all duration-300 group"
              >
                <div className="text-3xl font-display font-black text-red-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                  {item.stat}
                </div>
                <div className="text-slate-400">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution/Features Section */}
      <section id="features" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-4xl sm:text-5xl mb-4 text-white">
              Our <span className="text-gradient">Solution</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              End-to-end tokenization infrastructure that just works
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '⚡',
                title: '5-Minute Setup',
                desc: 'From idea to live tokenized asset faster than making coffee'
              },
              {
                icon: '💰',
                title: '£5,000 One-Time',
                desc: 'Complete platform setup vs. £50K-£250K alternatives'
              },
              {
                icon: '🔒',
                title: 'Compliance Built-In',
                desc: 'Automated KYC/AML, investor accreditation, regulatory reporting'
              },
              {
                icon: '🏦',
                title: 'Instant Liquidity',
                desc: 'Built-in marketplace with active institutional investors'
              },
              {
                icon: '🎨',
                title: 'White-Label',
                desc: 'Launch under your brand, own the customer relationship'
              },
              {
                icon: '🔗',
                title: 'API Ecosystem',
                desc: 'Integrate with third-party platforms for maximum distribution'
              },
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm hover:border-teal-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-teal-500/10 group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/30 border-y border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-black text-4xl sm:text-5xl mb-4 text-white">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-xl text-slate-400">
              Four simple steps to tokenize your assets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { num: '01', title: 'Sign Up', desc: 'Create account and complete business KYC' },
              { num: '02', title: 'Configure', desc: 'Design your token economics visually' },
              { num: '03', title: 'Deploy', desc: 'Automated smart contract deployment' },
              { num: '04', title: 'Go Live', desc: 'Instant marketplace access' },
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm hover:border-teal-500/50 transition-all duration-300 hover:scale-105">
                  <div className="text-6xl font-display font-black text-gradient mb-4 opacity-50">
                    {step.num}
                  </div>
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm">
                    {step.desc}
                  </p>
                </div>
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-teal-500 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Trust Section */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 backdrop-blur-sm">
            <h3 className="font-display font-black text-3xl mb-6 text-white">
              Trusted By Forward-Thinking Businesses
            </h3>
            <p className="text-slate-400 text-lg mb-8">
              Join companies that are already revolutionizing their capital formation with Nimopa
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg">Property Developers</span>
              <span className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg">Private Equity Firms</span>
              <span className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg">Fintech Platforms</span>
              <span className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg">Asset Managers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Early Access Form Section */}
      <section id="early-access" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900/30 to-slate-950">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-teal-500/30 rounded-3xl p-12 backdrop-blur-sm card-glow">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6">
                <span className="text-teal-400 font-semibold">🎯 Limited Early Bird Spots</span>
              </div>
              
              <h2 className="font-display font-black text-4xl sm:text-5xl mb-4 text-white">
                Get <span className="text-gradient">Early Access</span>
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Join our exclusive early bird program and be among the first to tokenize your assets. 
                Special pricing and priority support for founding clients.
              </p>
            </div>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-slate-300 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                    placeholder="Your company"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                >
                  Join Early Bird Program →
                </button>

                <p className="text-xs text-slate-500 text-center">
                  By signing up, you agree to receive updates about Nimopa. Unsubscribe anytime.
                </p>
              </form>
            ) : (
              <div className="text-center py-12 animate-scale-in">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-black text-3xl text-white mb-4">
                  You're On The List! 🎉
                </h3>
                <p className="text-slate-400 text-lg">
                  We'll be in touch soon with your early bird access details.
                </p>
              </div>
            )}
          </div>

          {/* Additional benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { icon: '💎', title: 'Founding Member Pricing', desc: 'Lock in special rates forever' },
              { icon: '🚀', title: 'Priority Launch', desc: 'First access to new features' },
              { icon: '🤝', title: 'Dedicated Support', desc: 'Direct line to our team' },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-slate-900/30 border border-slate-800 rounded-xl p-6 text-center backdrop-blur-sm">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h4 className="font-bold text-white mb-2">{benefit.title}</h4>
                <p className="text-sm text-slate-400">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/50 py-12 px-4 sm:px-6 lg:px-8 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-slate-950 font-display font-black text-xl">N</span>
                </div>
                <span className="font-display font-black text-2xl text-gradient">NIMOPA</span>
              </div>
              <p className="text-slate-400 mb-4 max-w-sm">
                Building the infrastructure for the next generation of capital markets. 
                Tokenization made accessible to every business.
              </p>
              <p className="text-sm text-slate-500">
                © 2026 Nimopa Limited. All rights reserved.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">About</a></li>
                <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">Careers</a></li>
                <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">API (Coming Soon)</a></li>
                <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">Support</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/50 text-center text-sm text-slate-500">
            <p>Tokenization infrastructure for the modern world 🌍</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
