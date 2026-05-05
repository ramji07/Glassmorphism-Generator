/**
 * GlassPreview — Renders a live glassmorphism card preview.
 * Receives all style config props from the generator state.
 */
export default function GlassPreview({ config }) {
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

  const opacityHex = Math.round(opacity * 2.55).toString(16).padStart(2, '0')

  // Compute background
  const bgStyle = useGradient
    ? `linear-gradient(${gradientAngle}deg, ${gradientFrom}${opacityHex}, ${gradientTo}${opacityHex})`
    : `rgba(${hexToRgb(bgColor)}, ${(opacity / 100).toFixed(2)})`

  const shadowAlpha = (shadowIntensity / 100).toFixed(2)
  const shadow = `0 8px ${shadowIntensity * 2}px 0 rgba(0,0,0,${shadowAlpha}), 0 2px 8px rgba(0,0,0,0.2)`

  const cardStyle = {
    width: `${cardWidth}px`,
    height: `${cardHeight}px`,
    borderRadius: `${borderRadius}px`,
    background: bgStyle,
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    border: `${borderWidth}px solid rgba(${hexToRgb(borderColor)}, 0.2)`,
    boxShadow: shadow,
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    maxWidth: '100%',
    flexShrink: 0,
  }

  return (
    <div
      className="flex items-center justify-center w-full min-h-[320px] relative overflow-hidden rounded-2xl"
      style={{
        background: 'linear-gradient(135deg, #1a0533 0%, #0a1628 40%, #0d2440 70%, #160a2e 100%)',
      }}
      aria-label="Glassmorphism card preview"
    >
      {/* Background shapes for context */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-48 h-48 rounded-full opacity-40"
          style={{ background: '#bf00ff', filter: 'blur(60px)', top: '-20px', left: '-20px' }}
        />
        <div
          className="absolute w-40 h-40 rounded-full opacity-30"
          style={{ background: '#00f5ff', filter: 'blur(50px)', bottom: '-10px', right: '10px' }}
        />
        <div
          className="absolute w-32 h-32 rounded-full opacity-25"
          style={{ background: '#ff0080', filter: 'blur(40px)', bottom: '30px', left: '30%' }}
        />
      </div>

      {/* The glass card */}
      <div style={cardStyle} role="img" aria-label="Generated glassmorphism card">
        {/* Sample card content */}
        <div>
          <div
            className="w-10 h-10 rounded-xl mb-3"
            style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)' }}
          />
          <h3 style={{ color: '#fff', fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.4rem' }}>
            Glass Card
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', lineHeight: 1.5 }}>
            A beautiful glassmorphism card with live preview. Customize the controls to adjust the effect.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '1rem' }}>
          <div style={{ height: '2px', flex: 1, background: 'linear-gradient(90deg, #00f5ff, #bf00ff)', borderRadius: '2px' }} />
          <div style={{ height: '2px', width: '20px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }} />
        </div>
      </div>
    </div>
  )
}

// Helper: hex to rgb
function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const bigint = parseInt(clean, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return `${r},${g},${b}`
}
