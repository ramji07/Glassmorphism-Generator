import { useState } from 'react'
import toast from 'react-hot-toast'

/**
 * CodeOutput — Displays generated CSS and HTML code with copy & download functionality.
 */
export default function CodeOutput({ css, html }) {
  const [activeTab, setActiveTab] = useState('css')

  const code = activeTab === 'css' ? css : html

  // Copy to clipboard
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      toast.success(`${activeTab.toUpperCase()} copied to clipboard!`)
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea')
      el.value = code
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      toast.success(`${activeTab.toUpperCase()} copied!`)
    }
  }

  // Download as .css or .html file
  const handleDownload = () => {
    const ext = activeTab === 'css' ? 'css' : 'html'
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `glassmorphism.${ext}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success(`glassmorphism.${ext} downloaded!`)
  }

  // Token colouring for CSS
  const highlight = (code) => {
    if (activeTab === 'html') {
      return code
        .replace(/(&lt;\/?[\w-]+)/g, '<span class="text-blue-400">$1</span>')
        .replace(/([\w-]+)=/g, '<span class="text-yellow-300">$1</span>=')
        .replace(/"([^"]*)"/g, '"<span class="text-green-300">$1</span>"')
    }
    return code
      .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-slate-500">$1</span>')
      .replace(/([a-z-]+)(\s*:)/g, '<span class="text-cyan-300">$1</span>$2')
      .replace(/(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))/g, '<span class="text-pink-400">$1</span>')
      .replace(/(\d+(?:\.\d+)?(?:px|%|deg|em|rem|vh|vw)?)/g, '<span class="text-amber-300">$1</span>')
  }

  const escapedCode = code.replace(/</g, '&lt;').replace(/>/g, '&gt;')

  return (
    <div className="glass-card overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center gap-1 p-3 border-b border-white/5">
        {['css', 'html'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 ${
              activeTab === tab
                ? 'bg-gradient-to-r from-cyan-400/20 to-purple-500/20 text-cyan-400 border border-cyan-400/20'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            .{tab}
          </button>
        ))}

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-cyan-400/10 text-cyan-400 hover:bg-cyan-400/20 border border-cyan-400/20 transition-all duration-200 active:scale-95"
            aria-label="Copy code"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border border-purple-500/20 transition-all duration-200 active:scale-95"
            aria-label="Download code file"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Save
          </button>
        </div>
      </div>

      {/* Code block */}
      <div className="p-4 overflow-x-auto max-h-80">
        <pre
          className="text-xs font-mono leading-relaxed text-slate-300"
          dangerouslySetInnerHTML={{ __html: highlight(escapedCode) }}
        />
      </div>
    </div>
  )
}
