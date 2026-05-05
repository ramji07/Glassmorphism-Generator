import { useState } from 'react'
import SEO from '../components/SEO.jsx'
import AdBanner from '../components/AdBanner.jsx'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Handle form submission via Formspree / Web3Forms / Netlify
  // To use Formspree: replace action with https://formspree.io/f/YOUR_FORM_ID
  // To use Web3Forms: replace action with https://api.web3forms.com/submit and add access_key hidden input
  // To use Netlify: add data-netlify="true" to the form element and netlify-honeypot
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      // ── Formspree integration ──────────────────────────────────────────────
      // const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      //   body: JSON.stringify(form),
      // })
      // if (!res.ok) throw new Error('Submission failed')

      // ── Web3Forms integration ──────────────────────────────────────────────
      // const res = await fetch('https://api.web3forms.com/submit', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      //   body: JSON.stringify({ access_key: 'YOUR_WEB3FORMS_KEY', ...form }),
      // })

      // ── Demo: simulate success ─────────────────────────────────────────────
      await new Promise((r) => setTimeout(r, 1000))
      setSubmitted(true)
      toast.success('Message sent successfully!')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <SEO
        title="Contact Us – GlassmorphismGenerator.com"
        description="Get in touch with the GlassmorphismGenerator.com team. Have questions, feedback, or suggestions? We'd love to hear from you."
        canonical="https://glassmorphismgenerator.com/contact"
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AdBanner slot="top" className="mb-8" />

        <div className="text-center mb-10">
          <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-slate-400">
            Have a question, suggestion, or found a bug? Drop us a message.
          </p>
        </div>

        {submitted ? (
          <div className="glass-card p-10 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="font-display font-bold text-xl text-white mb-2">Message Sent!</h2>
            <p className="text-slate-400 mb-6">Thanks for reaching out. We'll get back to you within 24–48 hours.</p>
            <button onClick={() => setSubmitted(false)} className="btn-ghost text-sm">
              Send another message
            </button>
          </div>
        ) : (
          <div className="glass-card p-6 md:p-8">
            {/*
              Netlify Forms: Add data-netlify="true" and name="contact" to this form.
              Formspree: Change action to "https://formspree.io/f/YOUR_FORM_ID" and method="POST".
              Web3Forms: Use fetch in handleSubmit with your access_key.
            */}
            <form
              name="contact"
              onSubmit={handleSubmit}
              /* data-netlify="true" — uncomment for Netlify */
              /* action="https://formspree.io/f/YOUR_ID" method="POST" — uncomment for Formspree */
              className="space-y-5"
              noValidate
            >
              {/* Hidden field for Netlify */}
              {/* <input type="hidden" name="form-name" value="contact" /> */}

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-slate-400 mb-2">
                  Full Name <span className="text-pink-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="input-field"
                  aria-required="true"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-slate-400 mb-2">
                  Email Address <span className="text-pink-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="input-field"
                  aria-required="true"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-slate-400 mb-2">
                  Subject <span className="text-pink-400">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="input-field"
                  aria-required="true"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-slate-400 mb-2">
                  Message <span className="text-pink-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what's on your mind..."
                  className="input-field resize-none"
                  aria-required="true"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                      <path d="M12 2a10 10 0 0 1 10 10" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message →'
                )}
              </button>
            </form>
          </div>
        )}

        <div className="mt-8 text-center text-slate-600 text-xs">
          We typically respond within 24–48 business hours.
        </div>

        <AdBanner slot="inline" className="mt-8" />
      </div>
    </>
  )
}
