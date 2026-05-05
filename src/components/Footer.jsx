import { Link } from 'react-router-dom'

const footerLinks = {
  Tool: [
    { to: '/#generator', label: 'CSS Generator' },
    { to: '/#examples', label: 'Examples' },
    { to: '/#faq', label: 'FAQ' },
  ],
  Company: [
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ],
  Legal: [
    { to: '/privacy-policy', label: 'Privacy Policy' },
    { to: '/terms-and-conditions', label: 'Terms & Conditions' },
    { to: '/disclaimer', label: 'Disclaimer' },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#030712]/60 backdrop-blur-xl mt-20">
      {/* Ad Placeholder - Footer */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="w-full h-16 rounded-xl border border-dashed border-white/10 flex items-center justify-center text-slate-600 text-xs font-mono bg-white/[0.02] mb-6">
          [ Footer Ad — 728×90 ]
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center font-display font-black text-black text-sm">
                G
              </div>
              <span className="font-display font-bold text-white text-lg">
                Glass<span className="gradient-text">morphism</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Free online glassmorphism CSS generator. Create stunning glass UI effects in seconds.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="font-display font-semibold text-white mb-4 text-sm">{group}</h3>
              <ul className="space-y-2.5">
                {links.map(({ to, label }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-slate-500 hover:text-cyan-400 text-sm transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            © {year} GlassmorphismGenerator.com — All rights reserved.
          </p>
          <p className="text-slate-700 text-xs font-mono">
            Built with ❤️ for designers & developers
          </p>
        </div>
      </div>
    </footer>
  )
}
