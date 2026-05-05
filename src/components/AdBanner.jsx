/**
 * AdBanner — Placeholder for Google AdSense ad units.
 * Replace the inner content with real <ins class="adsbygoogle"> tags.
 *
 * @param {object} props
 * @param {'top'|'sidebar'|'inline'|'footer'} props.slot - Ad position
 * @param {string} [props.className] - Extra class names
 */
export default function AdBanner({ slot = 'inline', className = '' }) {
  const configs = {
    top: {
      label: 'Top Banner Ad — 728×90 / 320×50 (mobile)',
      height: 'h-16 md:h-[90px]',
    },
    sidebar: {
      label: 'Sidebar Ad — 300×250',
      height: 'h-[250px] w-full max-w-[300px]',
    },
    inline: {
      label: 'In-Content Ad — 728×90',
      height: 'h-[90px]',
    },
    footer: {
      label: 'Footer Ad — 728×90',
      height: 'h-[90px]',
    },
  }

  const { label, height } = configs[slot] || configs.inline

  return (
    <div
      className={`w-full ${height} rounded-xl border border-dashed border-white/10 flex items-center justify-center bg-white/[0.015] ${className}`}
      aria-label="Advertisement"
    >
      {/* ——— Replace this div with your AdSense <ins> tag ——— */}
      <span className="text-slate-700 text-xs font-mono select-none">
        [ {label} ]
      </span>
      {/* ——————————————————————————————————————————————————— */}
    </div>
  )
}
