import { useEffect, useMemo, useState } from 'react'
import { BatteryCharging, Check, Clock3, MapPin, Pause, Play, RotateCcw, Zap } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button, Gauge } from '../components/UI'
import { tunisiaStations } from '../data/tunisiaStations'
import { PageHeader } from './StationComponents'

const formatDuration = minutes => {
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  return hours ? `${hours}h ${remainingMinutes}m` : `${remainingMinutes} min`
}

export default function ChargeTracker() {
  const [searchParams] = useSearchParams()
  const station = tunisiaStations.find(item => item.id === searchParams.get('station'))
  const [battery, setBattery] = useState(42)
  const [target, setTarget] = useState(80)
  const [capacityKWh, setCapacityKWh] = useState(60)
  const [powerKW, setPowerKW] = useState(50)
  const [sessionStart, setSessionStart] = useState(42)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [status, setStatus] = useState('idle')

  const active = status === 'charging' || status === 'paused'
  const energyAdded = Math.max(0, ((battery - sessionStart) / 100) * capacityKWh)
  const estimatedMinutes = Math.ceil(Math.max(0, target - battery) * capacityKWh / (100 * powerKW) * 60)
  const sessionProgress = sessionStart >= target
    ? 100
    : Math.max(0, Math.min(100, ((battery - sessionStart) / (target - sessionStart)) * 100))
  const statusText = useMemo(() => ({
    idle: 'Ready to start',
    charging: 'Charging in progress',
    paused: 'Session paused',
    complete: 'Target reached'
  }[status]), [status])

  useEffect(() => {
    if (status !== 'charging') return undefined
    const incrementPerSecond = powerKW / capacityKWh * 100 / 3600
    const timer = window.setInterval(() => {
      setBattery(current => Math.min(target, current + incrementPerSecond))
      setElapsedSeconds(current => current + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [status, target, capacityKWh, powerKW])

  useEffect(() => {
    if (status === 'charging' && battery >= target) setStatus('complete')
  }, [battery, target, status])

  const startSession = () => {
    if (target <= battery) return
    if (status !== 'paused') {
      setSessionStart(battery)
      setElapsedSeconds(0)
    }
    setStatus('charging')
  }

  const stopSession = () => {
    setStatus('idle')
    setSessionStart(battery)
    setElapsedSeconds(0)
  }

  const resetDemo = () => {
    setStatus('idle')
    setBattery(42)
    setTarget(80)
    setSessionStart(42)
    setElapsedSeconds(0)
  }

  return <div className="charge-tracker-page">
    <PageHeader
      eyebrow="PERSONAL CHARGING DEMO"
      title={<>Track your <span>charge.</span></>}
      description="Follow a simulated battery percentage while your vehicle charges."
      action={<Link className="location-button" to="/stations"><MapPin size={15} />Find a station</Link>}
    />

    <div className="charge-demo-notice"><Zap size={15} /><span>Demo tracker only. It is not connected to a car or charger, and does not report real-time charging data.</span></div>

    <div className="charge-tracker-grid">
      <section className="charge-session-card" aria-label="Charging session progress">
        <div className="charge-session-heading">
          <div><span className="public-eyebrow">LIVE SESSION · DEMO</span><h2>{statusText}</h2></div>
          <span className={`charge-status-pill charge-status-${status}`}><i />{status === 'charging' ? 'CHARGING' : status === 'paused' ? 'PAUSED' : status === 'complete' ? 'COMPLETE' : 'STANDBY'}</span>
        </div>
        <div className="charge-progress-content">
          <div className={`charge-gauge ${status === 'charging' ? 'charge-gauge-active' : ''}`} aria-live="polite">
            <Gauge value={battery} size={186} label="BATTERY" />
          </div>
          <div className="charge-session-stats">
            <div><span><Zap size={14} />Charge rate</span><strong>{powerKW} <small>kW</small></strong></div>
            <div><span><BatteryCharging size={14} />Energy added</span><strong>{energyAdded.toFixed(1)} <small>kWh</small></strong></div>
            <div><span><Clock3 size={14} />{status === 'charging' || status === 'paused' ? 'Time elapsed' : 'Est. to target'}</span><strong>{status === 'charging' || status === 'paused' ? formatDuration(Math.floor(elapsedSeconds / 60)) : formatDuration(estimatedMinutes)}</strong></div>
          </div>
        </div>
        <div className="charge-target-progress">
          <div><span>Session progress</span><b>{Math.round(sessionProgress)}%</b></div>
          <div className="charge-progress-track" role="progressbar" aria-label="Progress from session start to target" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(sessionProgress)}><i style={{ width: `${sessionProgress}%` }} /></div>
          <div className="charge-progress-labels"><span>Start {Math.round(sessionStart)}%</span><span>Target {target}%</span></div>
        </div>
        <div className="charge-session-actions">
          {status === 'charging'
            ? <Button variant="secondary" onClick={() => setStatus('paused')}><Pause size={15} />Pause session</Button>
            : <Button variant="primary" onClick={startSession} disabled={status === 'complete' || target <= battery}>{status === 'paused' ? <Play size={15} /> : status === 'complete' ? <Check size={15} /> : <Play size={15} />}{status === 'paused' ? 'Resume session' : status === 'complete' ? 'Target reached' : 'Start demo session'}</Button>}
          {(active || status === 'complete') && <Button variant="secondary" onClick={stopSession}>End session</Button>}
          {status === 'idle' && <button className="charge-reset-button" onClick={resetDemo}><RotateCcw size={14} />Reset demo</button>}
        </div>
      </section>

      <aside className="charge-settings-column">
        <section className="charge-settings-card">
          <div className="charge-card-heading"><span className="charge-settings-icon"><BatteryCharging size={16} /></span><div><h2>Session setup</h2><p>Adjust demo values before starting.</p></div></div>
          <label className="charge-range-setting"><span><span>Starting battery</span><b>{Math.round(battery)}%</b></span><input type="range" min="5" max="99" step="1" value={Math.round(battery)} disabled={active} onChange={event => { const value = Number(event.target.value); setBattery(value); setSessionStart(value); if (target <= value) setTarget(Math.min(value + 1, 100)) }} aria-label="Starting battery percentage" /><span className="charge-range-labels"><small>5%</small><small>99%</small></span></label>
          <label className="charge-range-setting"><span><span>Charge limit</span><b>{target}%</b></span><input type="range" min={Math.min(Math.floor(battery) + 1, 100)} max="100" step="1" value={target} disabled={active} onChange={event => setTarget(Number(event.target.value))} aria-label="Target charge percentage" /><span className="charge-range-labels"><small>{Math.min(Math.floor(battery) + 1, 100)}%</small><small>100%</small></span></label>
          <label className="charge-select-setting"><span>Battery capacity</span><select value={capacityKWh} disabled={active} onChange={event => setCapacityKWh(Number(event.target.value))} aria-label="Battery capacity"><option value="40">40 kWh</option><option value="60">60 kWh</option><option value="80">80 kWh</option><option value="100">100 kWh</option></select></label>
          <label className="charge-select-setting"><span>Charging power</span><select value={powerKW} disabled={active} onChange={event => setPowerKW(Number(event.target.value))} aria-label="Charging power"><option value="7">7 kW · AC</option><option value="11">11 kW · AC</option><option value="50">50 kW · DC fast</option><option value="100">100 kW · DC fast</option></select></label>
        </section>

        <section className="charge-station-card">
          <span className="public-eyebrow">{station ? 'SELECTED STATION' : 'READY WHEN YOU ARE'}</span>
          {station ? <><h2>{station.name}</h2><p><MapPin size={13} />{station.city}, {station.region}</p><div className="charge-station-meta"><span>{station.maxPower} kW max</span><span>{station.available}/{station.total} available</span></div></> : <><h2>Choose where to charge</h2><p>Explore the map to find a charging location near you.</p><Link to="/" className="charge-station-link">Explore charging map <MapPin size={13} /></Link></>}
        </section>
      </aside>
    </div>

    <div className="charge-tracker-footnote"><Check size={14} /><span>Battery percentage and time estimates are simulated locally using your selected battery size and charge rate.</span></div>
  </div>
}
