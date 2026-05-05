import { Link } from 'react-router-dom'
import SEO from '../components/SEO.jsx'
import AdBanner from '../components/AdBanner.jsx'

export default function About() {
  return (
    <>
      <SEO
        title="About Us – GlassmorphismGenerator.com"
        description="Learn about GlassmorphismGenerator.com — a free online tool for designers and developers to create stunning glassmorphism CSS effects effortlessly."
        canonical="https://glassmorphismgenerator.com/about"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AdBanner slot="top" className="mb-8" />

        <div className="text-center mb-12">
          <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
            About <span className="gradient-text">Us</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            We build free tools for the design and development community.
          </p>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8">
            <h2 className="font-display font-bold text-xl text-white mb-4">Our Mission</h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                GlassmorphismGenerator.com was created to give designers and developers a fast, intuitive, and completely free way to experiment with glassmorphism CSS effects — without writing a single line of code manually.
              </p>
              <p>
                We believe great design tools should be accessible to everyone, from seasoned professionals to students just learning CSS. Our generator handles the complex math of backdrop filters, opacity layering, and shadow stacking — so you can focus on creativity.
              </p>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="font-display font-bold text-xl text-white mb-4">What We Offer</h2>
            <ul className="space-y-3 text-slate-400">
              {[
                'Free glassmorphism CSS generator with live preview',
                'One-click CSS copy and file download',
                'Random style generator for inspiration',
                'HTML + CSS code examples ready to use',
                'No registration, no account, no paywalls',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-0.5 flex-shrink-0">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-8">
            <h2 className="font-display font-bold text-xl text-white mb-4">Built For the Community</h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              This tool is built and maintained by a small team passionate about web design and developer experience. We're constantly improving the generator based on community feedback and evolving design trends.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Have a suggestion or found a bug? We'd love to hear from you.
            </p>
            <div className="mt-6">
              <Link to="/contact" className="btn-primary inline-flex">
                Get in Touch →
              </Link>
            </div>
          </div>
        </div>

        <AdBanner slot="inline" className="mt-8" />
      </div>
    </>
  )
}
