// Kleine Bausteine, die alle Listen teilen.

export function TextInput({ value, onChange, placeholder, ariaLabel }) {
  return (
    <input
      type="text"
      className="in in--text"
      value={value ?? ''}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export function NumInput({ value, onChange, ariaLabel, step = 'any', min = 0 }) {
  return (
    <input
      type="number"
      className="in in--num"
      value={value ?? ''}
      step={step}
      min={min}
      inputMode="decimal"
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export function CurrencyPick({ value, onChange, ariaLabel }) {
  return (
    <select
      className="in in--cur"
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="TRY">₺</option>
      <option value="EUR">€</option>
    </select>
  )
}

export function Pick({ value, onChange, ariaLabel, options, className = '' }) {
  return (
    <select
      className={`in in--pick ${className}`}
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((o) => (
        <option value={o.value} key={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

export function RemoveButton({ onClick, label }) {
  return (
    <button type="button" className="row-remove" onClick={onClick} aria-label={label} title={label}>
      ×
    </button>
  )
}

export function AddButton({ onClick, children }) {
  return (
    <button type="button" className="add" onClick={onClick}>
      + {children}
    </button>
  )
}
