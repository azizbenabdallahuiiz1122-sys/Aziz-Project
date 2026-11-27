import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, BatteryCharging, ChevronRight, DoorOpen, Fan, Flashlight, LockKeyhole, MapPin, MoreHorizontal, PackageOpen, Settings2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useVehicle } from '../store/VehicleContext'
import { Button, Card, Gauge, PageHeader, SectionHeading, StatTile } from '../components/UI'
import VehicleArt from '../components/VehicleArt'

export default function Dashboard() {
  const { battery, units, locked, toggleLock, climateOn, setClimateOn, notify, vehicle } = useVehicle()
  const [model, trim] = vehicle.split(' · ')
  const [rangeUnit, setRangeUnit] = useState(units)
  const distance = Math.round(498 * battery / 100)
  const quickActions = [
    { label: locked ? 'Unlock' : 'Lock', icon: LockKeyhole, action: toggleLock, active: !locked },
    { label: 'Climate', icon: Fan, action: () => { setClimateOn(!climateOn); notify(climateOn ? 'Climate turned off' : 'Cabin preconditioning started') }, active: climateOn },
    { label: 'Charge', icon: BatteryCharging, to: '/charging' },
    { label: 'Flash', icon: Flashlight, action: () => notify('Lights flashed') },
    { label: 'Trunk', icon: PackageOpen, action: () => notify('Trunk opened') }
  ]
  return <div>
    <PageHeader eyebrow="WEDNESDAY, MAY 21, 2025" title="Good morning, Alex" description="Your Model S is ready when you are." action={<button className="more-button" aria-label="More dashboard options"><MoreHorizontal size={20} /></button>} />
    <div className="dashboard-grid">
      <Card className="hero-card">
        <div className="hero-top"><div><div className="eyebrow">YOUR VEHICLE</div><h2>{model} <span>{trim}</span></h2></div><div className="vehicle-online"><i /> ONLINE</div></div>
        <div className="vehicle-visual"><div className="visual-glow" /><VehicleArt /><span className="visual-label"><span /> Pearl white multi-coat</span></div>
        <div className="hero-bottom">
          <div className="battery-display"><Gauge value={battery} size={116} label="BATTERY" /><div className="range-value"><span className="eyebrow">EST. RANGE</span><strong>{rangeUnit === 'km' ? distance : Math.round(distance * .621)}<small> {rangeUnit}</small></strong><button className="unit-toggle" onClick={() => setRangeUnit(rangeUnit === 'km' ? 'mi' : 'km')} aria-label="Toggle range units">{rangeUnit === 'km' ? 'Switch to mi' : 'Switch to km'}</button></div></div>
          <div className="hero-range-note"><span className="range-line"><i style={{ width: `${battery}%` }} /></span><span>Battery health <b>Excellent</b></span></div>
        </div>
      </Card>
      <Card className="quick-card">
        <SectionHeading title="Quick controls" action={<Link to="/controls" className="text-link">All controls <ChevronRight size={14} /></Link>} />
        <div className="quick-actions">{quickActions.map(({ label, icon: Icon, action, to, active }) => to ? <Link to={to} className="quick-action" key={label}><span className="quick-icon"><Icon size={20} /></span><span>{label}</span></Link> : <button className={`quick-action ${active ? 'quick-selected' : ''}`} key={label} onClick={action}><span className="quick-icon"><Icon size={20} /></span><span>{label}</span></button>)}</div>
        <div className="quick-status"><span className="status-pulse" /><div><strong>{climateOn ? 'Cabin preconditioning' : 'Everything looks good'}</strong><small>{climateOn ? 'Climate is running · 21°' : 'No alerts or issues detected'}</small></div><ChevronRight size={16} /></div>
      </Card>
    </div>
    <div className="dashboard-lower">
      <Card className="status-card">
        <SectionHeading title="Vehicle status" action={<Link to="/controls" className="text-link">Details <ChevronRight size={14} /></Link>} />
        <div className="status-grid">
          <StatTile icon={DoorOpen} label="Doors" value="All closed" meta={locked ? 'Vehicle locked' : 'Vehicle unlocked'} />
          <StatTile icon={Settings2} label="Tire pressure" value="42 psi" meta="All tires normal" />
          <StatTile icon={BatteryCharging} label="Software" value="v12.4.3" meta="Up to date" />
          <StatTile icon={MapPin} label="Parked at" value="Home" meta="San Francisco, CA" />
        </div>
        <div className="status-updated"><span><i /> All systems operational</span><small>Updated 2 minutes ago</small></div>
      </Card>
      <Card className="trip-card">
        <SectionHeading title="This week" action={<button className="icon-button" aria-label="Weekly summary options"><MoreHorizontal size={18} /></button>} />
        <div className="trip-stat"><div><span className="eyebrow">DISTANCE DRIVEN</span><strong>284 <small>km</small></strong></div><div className="trend-positive"><ArrowDownRight size={15} /> 8%<small> vs last week</small></div></div>
        <div className="mini-bars" aria-label="Weekly distance bar chart">{[36, 57, 42, 75, 58, 91, 48].map((h, i) => <div key={i} className="mini-bar-col"><span style={{ height: `${h}%` }} className={i === 5 ? 'bar-current' : ''} /><small>{['T', 'F', 'S', 'S', 'M', 'T', 'W'][i]}</small></div>)}</div>
        <div className="trip-foot"><span><ArrowUpRight size={15} /> 142 Wh/km average</span><Link to="/insights">View insights <ChevronRight size={13} /></Link></div>
      </Card>
    </div>
  </div>
}
