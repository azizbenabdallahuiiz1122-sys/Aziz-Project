import { NavLink } from 'react-router-dom'
import { Activity, BatteryCharging, CarFront, CircleUserRound, CreditCard, Gauge, LayoutDashboard, LockKeyhole, Settings2, Thermometer } from 'lucide-react'
import { useVehicle } from '../store/VehicleContext'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/charging', label: 'Charging', icon: BatteryCharging },
  { to: '/climate', label: 'Climate', icon: Thermometer },
  { to: '/controls', label: 'Controls', icon: LockKeyhole },
  { to: '/wallet', label: 'Wallet', icon: CreditCard },
  { to: '/insights', label: 'Insights', icon: Activity },
  { to: '/settings', label: 'Settings', icon: Settings2 }
]

export function Sidebar() {
  const { vehicle } = useVehicle()
  const [model, trim] = vehicle.split(' · ')
  return <aside className="sidebar">
    <NavLink to="/" className="brand"><span className="brand-mark"><CarFront size={21} /></span><span>voltx <small>by AZIZ</small></span></NavLink>
    <div className="side-label">YOUR VEHICLE</div>
    <div className="vehicle-mini"><div className="vehicle-mini-icon"><CarFront size={18} /></div><div><strong>{model}</strong><small>{trim} · 2024</small></div><span className="online-dot" /></div>
    <div className="side-label nav-label">MENU</div>
    <nav className="side-nav" aria-label="Main navigation">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === 'Charging' && <span className="nav-indicator" />}</NavLink>)}</nav>
    <div className="sidebar-bottom"><div className="support-card"><div className="support-icon"><Gauge size={17} /></div><strong>Everything in sync</strong><p>Your Model S is connected and ready.</p><span><i /> All systems normal</span></div><div className="user-mini"><div className="avatar">A</div><div><strong>Alex Morgan</strong><small>Personal account</small></div><CircleUserRound size={17} /></div></div>
  </aside>
}

export function BottomNav() {
  const mobileLinks = [links[0], links[1], links[2], links[4], links[6]]
  return <nav className="bottom-nav" aria-label="Mobile navigation">{mobileLinks.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `bottom-link ${isActive ? 'bottom-active' : ''}`}><Icon size={20} strokeWidth={1.9} /><span>{label}</span></NavLink>)}</nav>
}
