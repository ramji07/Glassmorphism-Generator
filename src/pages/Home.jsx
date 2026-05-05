import { useState, useCallback, useMemo } from 'react'
import toast from 'react-hot-toast'
import SEO from '../components/SEO.jsx'
import AdBanner from '../components/AdBanner.jsx'
import GlassPreview from '../components/GlassPreview.jsx'
import ControlPanel from '../components/ControlPanel.jsx'
import CodeOutput from '../components/CodeOutput.jsx'
import { faqs } from '../data/faq.js'

const DEFAULT_CONFIG = {
  blur: 12,
  opacity: 15,
  borderRadius: 20,
  borderWidth: 1,
  shadowIntensity: 40,
  bgColor: '#ffffff',
  borderColor: '#ffffff',
  cardWidth: 340,
  cardHeight: 260,
  useGradient: false,
  gradientFrom: '#00f5ff',
  gradientTo: '#bf00ff',
  gradientAngle: 135,
}

const STYLE_EXAMPLES = [
  { blur: 10, opacity: 10, color: '#ffffff', title: 'Subtle Frost' },
  { blur: 20, opacity: 15, color: '#00f5ff', title: 'Cyan Glow', gradient: true },
  { blur: 30, opacity: 8, color: '#ffffff', title: 'Deep Blur' },
  { blur: 15, opacity: 20, color: '#bf00ff', title: 'Purple Glass', gradient: true },
]

const PROPERTY_NOTES = [
  { prop: 'backdrop-filter: blur()', desc: 'Creates the frosted glass blur effect on content behind the element.' },
  { prop: 'background', desc: 'Sets a transparent color or gradient so the background remains visible.' },
  { prop: 'border', desc: 'Adds a soft edge highlight that makes the glass panel easier to read.' },
  { prop: 'box-shadow', desc: 'Creates depth with a floating shadow and a subtle inner highlight.' },
  { prop: 'border-radius', desc: 'Controls the rounded corners for a modern glass UI shape.' },
]

const HOW_TO_USE = [
  { step: '01', title: 'Adjust Controls', desc: 'Use the sliders to set blur, opacity, border radius, shadow, size, and colors.' },
  { step: '02', title: 'Preview Live', desc: 'Watch the glass card update instantly as every setting changes.' },
  { step: '03', title: 'Copy & Use', desc: 'Copy the generated CSS or full HTML and paste it into your project.' },
]

const FEATURES = [
  { icon: 'I', title: 'Instant Preview', desc: 'Every control update reflects immediately on the live preview card.' },
  { icon: 'C', title: 'One-Click Copy', desc: 'Copy production-ready CSS or HTML without hand-editing.' },
  { icon: 'R', title: 'Random Styles', desc: 'Generate a fresh glassmorphism style when you want quick inspiration.' },
  { icon: 'S', title: 'Download Code', desc: 'Save generated CSS or HTML directly from the code panel.' },
  { icon: 'M', title: 'Mobile Friendly', desc: 'Tune the effect from mobile, tablet, or desktop screens.' },
  { icon: 'N', title: 'No Sign-Up', desc: 'Use the generator freely without registration or accounts.' },
]

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const bigint = parseInt(clean, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return `${r}, ${g}, ${b}`
}

function randomConfig() {
  const colors = ['#ffffff', '#00f5ff', '#bf00ff', '#ff0080', '#4ade80', '#fbbf24', '#f43f5e', '#3b82f6']
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

  return {
    blur: Math.floor(Math.random() * 35) + 5,
    opacity: Math.floor(Math.random() * 25) + 5,
    borderRadius: Math.floor(Math.random() * 50) + 8,
    borderWidth: parseFloat((Math.random() * 3).toFixed(1)),
    shadowIntensity: Math.floor(Math.random() * 80) + 10,
    bgColor: pick(colors),
    borderColor: pick(colors),
    cardWidth: Math.floor(Math.random() * 200) + 260,
    cardHeight: Math.floor(Math.random() * 150) + 180,
    useGradient: Math.random() > 0.5,
    gradientFrom: pick(colors),
    gradientTo: pick(colors),
    gradientAngle: Math.floor(Math.random() * 360),
  }
}

function generateCSS(config) {
  const {
    blur,
    opacity,
    borderRadius,
    borderWidth,
    shadowIntensity,
    bgColor,
    borderColor,
    cardWidth,
    cardHeight,
    useGradient,
    gradientFrom,
    gradientTo,
    gradientAngle,
  } = config

  const alpha = (opacity / 100).toFixed(2)
  const opacityHex = Math.round((opacity / 100) * 255).toString(16).padStart(2, '0')
  const background = useGradient
    ? `linear-gradient(${gradientAngle}deg, ${gradientFrom}${opacityHex}, ${gradientTo}${opacityHex})`
    : `rgba(${hexToRgb(bgColor)}, ${alpha})`
  const shadowAlpha = (shadowIntensity / 100).toFixed(2)

  return `.glass-card {
  width: ${cardWidth}px;
  height: ${cardHeight}px;
  padding: 2rem;
  overflow: hidden;
  position: relative;

  background: ${background};
  backdrop-filter: blur(${blur}px);
  -webkit-backdrop-filter: blur(${blur}px);

  border: ${borderWidth}px solid rgba(${hexToRgb(borderColor)}, 0.2);
  border-radius: ${borderRadius}px;

  box-shadow:
    0 8px ${shadowIntensity * 2}px rgba(0, 0, 0, ${shadowAlpha}),
    0 2px 8px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}`
}

function generateHTML(config) {
  const css = generateCSS(config)

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Glassmorphism Card</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1a0533, #0a1628, #0d2440);
      font-family: system-ui, sans-serif;
    }

    ${css}

    .glass-card h2 {
      color: #fff;
      font-size: 1.25rem;
      margin: 0 0 0.5rem;
    }

    .glass-card p {
      color: rgba(255, 255, 255, 0.65);
      font-size: 0.875rem;
      margin: 0;
    }
  </style>
</head>
<body>
  <div class="glass-card">
    <h2>Glass Card</h2>
    <p>Beautiful glassmorphism effect using CSS backdrop-filter.</p>
  </div>
</body>
</html>`
}

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-white/5 rounded-2xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-white/[0.02] transition-colors duration-200"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-white text-sm md:text-base">{faq.question}</span>
        <span className={`text-cyan-400 transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-45' : ''}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>
      <div className="accordion-content" style={{ maxHeight: open ? '300px' : '0', opacity: open ? 1 : 0 }}>
        <p className="px-6 pb-5 text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
      </div>
    </div>
  )
}

function ExampleCard({ blur, opacity, color, title, gradient }) {
  const bg = gradient
    ? `linear-gradient(135deg, ${color}${Math.round(opacity * 2.55).toString(16).padStart(2, '0')}, rgba(191, 0, 255, ${(opacity / 100).toFixed(2)}))`
    : `rgba(${hexToRgb(color)}, ${(opacity / 100).toFixed(2)})`

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6 flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-1"
      style={{
        background: bg,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      }}
    >
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500" />
      <p className="font-display font-bold text-white text-sm">{title}</p>
      <p className="text-white/60 text-xs">blur: {blur}px | opacity: {opacity}%</p>
    </div>
  )
}

export default function Home() {
  const [config, setConfig] = useState(DEFAULT_CONFIG)

  const handleChange = useCallback((key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }, [])

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG)
    toast('Reset to default styles')
  }

  const handleRandom = () => {
    setConfig(randomConfig())
    toast.success('Random style generated')
  }

  const handleCopyCSS = async () => {
    try {
      await navigator.clipboard.writeText(generateCSS(config))
      toast.success('CSS copied to clipboard')
    } catch {
      toast.error('Copy failed. Use the code panel below.')
    }
  }

  const css = useMemo(() => generateCSS(config), [config])
  const html = useMemo(() => generateHTML(config), [config])

  return (
    <>
      <SEO
        title="Glassmorphism Generator - Free CSS Glass Effect"
        description="Free online Glassmorphism CSS Generator. Create beautiful frosted glass UI effects with live preview. Copy ready-to-use CSS instantly. No signup needed."
        canonical="https://glassmorphismgenerator.com/"
      />

      <section id="generator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-24">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-xs text-cyan-400 font-medium mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Free Online CSS Generator
          </div>
          <h1 className="font-display font-black text-4xl md:text-6xl text-white leading-tight mb-4">
            Glassmorphism <span className="gradient-text">Generator</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            Adjust the controls, preview your glass card live, then copy production-ready CSS or HTML.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button onClick={handleCopyCSS} className="btn-primary flex items-center gap-2 text-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy CSS
          </button>
          <button onClick={handleRandom} className="btn-ghost flex items-center gap-2 text-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8" cy="8" r="1" />
              <circle cx="16" cy="8" r="1" />
              <circle cx="12" cy="12" r="1" />
              <circle cx="8" cy="16" r="1" />
              <circle cx="16" cy="16" r="1" />
            </svg>
            Random Style
          </button>
          <button onClick={handleReset} className="btn-ghost flex items-center gap-2 text-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7" />
              <path d="M3 4v6h6" />
            </svg>
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-8">
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="glass-card p-5">
                <h2 className="font-display font-bold text-white text-sm mb-5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  Controls
                </h2>
                <ControlPanel config={config} onChange={handleChange} />
              </div>
              <AdBanner slot="sidebar" />
            </div>
          </aside>

          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-4">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-display font-bold text-white text-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Live Preview
                </h2>
                <span className="text-xs text-slate-500 font-mono">
                  {config.cardWidth}x{config.cardHeight}px
                </span>
              </div>
              <GlassPreview config={config} />
            </div>

            <div>
              <h2 className="font-display font-bold text-white text-sm mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                Generated Code
              </h2>
              <CodeOutput css={css} html={html} />
            </div>

            <AdBanner slot="inline" />

            <div className="glass-card p-5">
              <h3 className="font-display font-bold text-white text-sm mb-4">CSS Properties Explained</h3>
              <div className="space-y-3 text-sm">
                {PROPERTY_NOTES.map((item) => (
                  <div key={item.prop} className="flex flex-col sm:flex-row gap-2 sm:gap-4 sm:items-start">
                    <code className="text-xs bg-cyan-400/10 text-cyan-400 px-2 py-1 rounded-lg flex-shrink-0 font-mono">
                      {item.prop}
                    </code>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="what-is-glassmorphism" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-card p-8 md:p-12">
          <h2 className="section-title">What is Glassmorphism?</h2>
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>
              <strong className="text-slate-200">Glassmorphism</strong> is a modern UI design style that simulates frosted glass panels. It creates depth by layering semi-transparent elements with background blur over colorful or gradient backgrounds.
            </p>
            <p>
              The style is commonly used in web apps, mobile interfaces, and design systems because it gives panels a polished, layered look without heavy visual clutter.
            </p>
            <p>
              In CSS, the effect comes from <code className="text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded text-sm">backdrop-filter: blur()</code>, transparent backgrounds, subtle borders, and soft shadows.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 mb-8">
        <AdBanner slot="inline" />
      </div>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="section-title text-center mb-2">How to Use the Glassmorphism Generator</h2>
        <p className="section-subtitle text-center mx-auto mb-12">Generate polished glass CSS in 3 simple steps.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_TO_USE.map((item) => (
            <div key={item.step} className="glass-card p-6 relative overflow-hidden group hover:border-cyan-400/20 transition-colors duration-300">
              <div className="font-display font-black text-6xl text-white/[0.04] absolute -top-2 -right-2 select-none">
                {item.step}
              </div>
              <div className="gradient-text font-display font-bold text-sm mb-2">{item.step}</div>
              <h3 className="font-display font-bold text-white text-lg mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="examples" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">
        <h2 className="section-title text-center mb-2">Glassmorphism CSS Examples</h2>
        <p className="section-subtitle text-center mx-auto mb-12">Pre-built style examples to get started quickly.</p>

        <div className="rounded-3xl p-8 md:p-12" style={{ background: 'linear-gradient(135deg, #1a0533, #0a1628, #0d2440)' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STYLE_EXAMPLES.map((example) => (
              <ExampleCard key={example.title} {...example} />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a href="#generator" className="btn-primary">
            Create Your Own Style
          </a>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="section-title text-center mb-2">Why Use This Tool?</h2>
        <p className="section-subtitle text-center mx-auto mb-12">Built for developers and designers who want results fast.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="glass-card p-5 flex gap-4 hover:border-white/10 transition-colors">
              <span className="w-9 h-9 rounded-xl bg-white/5 text-cyan-400 flex items-center justify-center text-sm font-display font-bold flex-shrink-0">
                {feature.icon}
              </span>
              <div>
                <h3 className="font-display font-bold text-white text-sm mb-1">{feature.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 my-8">
        <AdBanner slot="inline" />
      </div>

      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">
        <h2 className="section-title text-center mb-2">Frequently Asked Questions</h2>
        <p className="section-subtitle text-center mx-auto mb-10">Everything you need to know about glassmorphism and this tool.</p>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <FaqItem key={faq.id} faq={faq} />
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div
          className="rounded-3xl p-8 md:p-12"
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <h2 className="font-display font-black text-3xl md:text-4xl text-white mb-4">
            Ready to Build Something <span className="gradient-text">Beautiful?</span>
          </h2>
          <p className="text-slate-400 mb-8">Create your perfect glass style and ship it today.</p>
          <a href="#generator" className="btn-primary px-10 py-4 rounded-2xl">
            Launch Generator - It's Free
          </a>
        </div>
      </section>
    </>
  )
}
