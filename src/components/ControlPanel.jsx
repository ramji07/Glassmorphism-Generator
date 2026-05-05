/**
 * ControlPanel — All glassmorphism configuration controls.
 * @param {object} props
 * @param {object} props.config - Current style config
 * @param {function} props.onChange - Update a single config key
 */

// Reusable slider row
function SliderControl({ label, id, value, min, max, step = 1, unit = '', onChange }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-xs font-medium text-slate-400">
          {label}
        </label>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-md">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        id={id}
        name={id}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
    </div>
  )
}

// Color picker row
function ColorControl({ label, id, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-xs font-medium text-slate-400 flex-1">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-slate-500">{value}</span>
        <input
          type="color"
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
        />
      </div>
    </div>
  )
}

export default function ControlPanel({ config, onChange }) {
  return (
    <div className="space-y-5">
      {/* Blur */}
      <SliderControl
        label="Background Blur"
        id="blur"
        value={config.blur}
        min={0}
        max={40}
        unit="px"
        onChange={(v) => onChange('blur', v)}
      />

      {/* Opacity */}
      <SliderControl
        label="Transparency / Opacity"
        id="opacity"
        value={config.opacity}
        min={0}
        max={100}
        unit="%"
        onChange={(v) => onChange('opacity', v)}
      />

      {/* Border Radius */}
      <SliderControl
        label="Border Radius"
        id="borderRadius"
        value={config.borderRadius}
        min={0}
        max={60}
        unit="px"
        onChange={(v) => onChange('borderRadius', v)}
      />

      {/* Border Width */}
      <SliderControl
        label="Border Width"
        id="borderWidth"
        value={config.borderWidth}
        min={0}
        max={6}
        step={0.5}
        unit="px"
        onChange={(v) => onChange('borderWidth', v)}
      />

      {/* Shadow */}
      <SliderControl
        label="Shadow Intensity"
        id="shadowIntensity"
        value={config.shadowIntensity}
        min={0}
        max={100}
        unit="%"
        onChange={(v) => onChange('shadowIntensity', v)}
      />

      {/* Card Size */}
      <SliderControl
        label="Card Width"
        id="cardWidth"
        value={config.cardWidth}
        min={200}
        max={600}
        unit="px"
        onChange={(v) => onChange('cardWidth', v)}
      />
      <SliderControl
        label="Card Height"
        id="cardHeight"
        value={config.cardHeight}
        min={150}
        max={500}
        unit="px"
        onChange={(v) => onChange('cardHeight', v)}
      />

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* Colors */}
      <ColorControl
        label="Background Color"
        id="bgColor"
        value={config.bgColor}
        onChange={(v) => onChange('bgColor', v)}
      />
      <ColorControl
        label="Border Color"
        id="borderColor"
        value={config.borderColor}
        onChange={(v) => onChange('borderColor', v)}
      />

      {/* Gradient toggle */}
      <div className="flex items-center justify-between">
        <label htmlFor="useGradient" className="text-xs font-medium text-slate-400 cursor-pointer">
          Use Gradient Background
        </label>
        <button
          role="switch"
          aria-checked={config.useGradient}
          id="useGradient"
          onClick={() => onChange('useGradient', !config.useGradient)}
          className={`relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 ${
            config.useGradient ? 'bg-gradient-to-r from-cyan-400 to-purple-500' : 'bg-white/10'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
              config.useGradient ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Gradient options (shown only when gradient is on) */}
      {config.useGradient && (
        <div className="space-y-3 pl-3 border-l-2 border-cyan-400/20">
          <ColorControl
            label="Gradient From"
            id="gradientFrom"
            value={config.gradientFrom}
            onChange={(v) => onChange('gradientFrom', v)}
          />
          <ColorControl
            label="Gradient To"
            id="gradientTo"
            value={config.gradientTo}
            onChange={(v) => onChange('gradientTo', v)}
          />
          <SliderControl
            label="Gradient Angle"
            id="gradientAngle"
            value={config.gradientAngle}
            min={0}
            max={360}
            unit="°"
            onChange={(v) => onChange('gradientAngle', v)}
          />
        </div>
      )}
    </div>
  )
}
