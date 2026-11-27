import { useState } from 'react'
import { AlertTriangle, CarFront, CircleDot, DoorOpen, Eye, LockKeyhole, PackageOpen, Shield, ShieldCheck, Sparkles, Wind } from 'lucide-react'
import { Button, Card, PageHeader, SectionHeading, Toggle } from '../components/UI'
import { useVehicle } from '../store/VehicleContext'

export default function Controls() {
  const { locked, toggleLock, notify } = useVehicle()
  const [windows, setWindows] = useState('Closed')
  const [sentry, setSentry] = useState(true)
  const [valet, setValet] = useState(false)
  const confirmAction = (action, message) => {
    if (window.confirm(`${message}? This action will be sent to your Model S.`)) notify(action)
  }
  return <div>
    <PageHeader eyebrow="REMOTE ACCESS" title="Vehicle controls" description="Your vehicle, at your fingertips." action={<span className="remote-online"><i /> Vehicle online</span>} />
    <div className="controls-grid">
      <Card className="security-card"><SectionHeading title="Access & security" /><div className="lock-display"><span className={`lock-large ${locked ? '' : 'unlocked'}`}><LockKeyhole size={27} /></span><div><b>{locked ? 'Vehicle is locked' : 'Vehicle is unlocked'}</b><small>{locked ? 'All doors and windows are secured' : 'Your vehicle is currently unlocked'}</small></div><span className="secure-check"><ShieldCheck size={18} /></span></div><Button variant={locked ? 'secondary' : 'primary'} className="lock-main-button" onClick={toggleLock}><LockKeyhole size={17} />{locked ? 'Unlock vehicle' : 'Lock vehicle'}</Button><div className="control-actions"><button onClick={() => confirmAction('Windows opened', 'Open all windows')}><Wind size={17} /><span>Vent windows</span></button><button onClick={() => confirmAction('Windows closed', 'Close all windows')}><CarFront size={17} /><span>Close windows</span></button></div></Card>
      <Card className="vehicle-openings-card"><SectionHeading title="Openings" /><div className="opening-item"><span className="opening-icon"><CarFront size={18} /></span><div><b>Windows</b><small>All windows {windows.toLowerCase()}</small></div><button className="small-outline" onClick={() => { const next = windows === 'Closed' ? 'Ventilated' : 'Closed'; setWindows(next); notify(`Windows ${next.toLowerCase()}`) }}>{windows === 'Closed' ? 'Vent' : 'Close'}</button></div><div className="opening-item"><span className="opening-icon"><PackageOpen size={18} /></span><div><b>Front trunk</b><small>Frunk is closed</small></div><button className="small-outline" onClick={() => confirmAction('Front trunk opened', 'Open the front trunk')}>Open</button></div><div className="opening-item"><span className="opening-icon"><DoorOpen size={18} /></span><div><b>Rear trunk</b><small>Trunk is closed</small></div><button className="small-outline" onClick={() => confirmAction('Rear trunk opened', 'Open the rear trunk')}>Open</button></div></Card>
      <Card className="mode-card"><SectionHeading title="Protection modes" /><div className="mode-row"><span className="mode-icon sentry-icon"><Eye size={18} /></span><div><b>Sentry Mode</b><small>Monitor your vehicle while parked</small></div><Toggle compact checked={sentry} label="Sentry mode" onChange={value => { setSentry(value); notify(value ? 'Sentry Mode enabled' : 'Sentry Mode disabled') }} /></div><div className="mode-row"><span className="mode-icon valet-icon"><Sparkles size={18} /></span><div><b>Valet Mode</b><small>Limit speed and hide personal data</small></div><Toggle compact checked={valet} label="Valet mode" onChange={value => { if (!value || window.confirm('Enable Valet Mode?')) { setValet(value); notify(value ? 'Valet Mode enabled' : 'Valet Mode disabled') } }} /></div></Card>
      <Card className="safety-card"><span className="safety-icon"><Shield size={20} /></span><div><b>Your vehicle is protected</b><p>Security features are active and your Model S is connected to the voltx network.</p><span><CircleDot size={13} /> Last activity · 2 minutes ago</span></div></Card>
    </div>
    <div className="controls-note"><AlertTriangle size={14} /> Remote commands can take a few moments to reach your vehicle. Make sure the area is safe before operating openings.</div>
  </div>
}
