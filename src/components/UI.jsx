import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export function Card({ children, className = '', ...props }) {
  return <section className={`card ${className}`} {...props}>{children}</section>
}

export function Button({ children, variant = 'secondary', className = '', ...props }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>
}

export function Toggle({ checked, onChange, label, compact = false }) {
  return <button type="button" className={`toggle-row ${compact ? 'toggle-compact' : ''}`} onClick={() => onChange(!checked)} role="switch" aria-checked={checked} aria-label={label}>
    {!compact && <span>{label}</span>}
    <span className={`switch ${checked ? 'switch-on' : ''}`} aria-hidden="true"><i /></span>
  </button>
}

export function StatTile({ label, value, meta, icon: Icon }) {
  return <div className="stat-tile">{Icon && <span className="stat-icon"><Icon size={16} /></span>}<div><span className="eyebrow">{label}</span><strong>{value}</strong>{meta && <small>{meta}</small>}</div></div>
}

export function Gauge({ value, size = 180, label = 'BATTERY' }) {
  const radius = 72
  const circumference = 2 * Math.PI * radius
  return <div className="gauge-wrap" style={{ width: size, height: size }}>
    <svg viewBox="0 0 160 160" className="gauge-svg" aria-label={`${Math.round(value)} percent ${label.toLowerCase()}`}>
      <circle cx="80" cy="80" r={radius} className="gauge-track" />
      <motion.circle cx="80" cy="80" r={radius} className="gauge-progress" strokeDasharray={circumference} initial={false} animate={{ strokeDashoffset: circumference * (1 - value / 100) }} transform="rotate(-90 80 80)" />
    </svg>
    <div className="gauge-center"><strong>{Math.round(value)}<span>%</span></strong><small>{label}</small></div>
  </div>
}

export function PageHeader({ eyebrow, title, description, action }) {
  return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="header-action">{action}</div>}</div>
}

export function EmptyState({ icon: Icon, title, description }) {
  return <div className="empty-state">{Icon && <Icon size={27} strokeWidth={1.5} />}<strong>{title}</strong><p>{description}</p></div>
}

export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return <div className="modal-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <motion.div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
      <div className="modal-heading"><h2 id="modal-title">{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={18} /></button></div>{children}
    </motion.div>
  </div>
}

export function Toast({ message }) {
  if (!message) return null
  return <motion.div className="toast" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>{message}</motion.div>
}

export function Pill({ children, active = false, ...props }) {
  return <button className={`pill ${active ? 'pill-active' : ''}`} {...props}>{children}</button>
}

export function SectionHeading({ title, action }) {
  return <div className="section-heading"><h2>{title}</h2>{action}</div>
}
