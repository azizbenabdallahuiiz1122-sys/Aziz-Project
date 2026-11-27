import { useState } from 'react'
import { Armchair, CarFront, Clock3, Fan, Flame, Snowflake, SunMedium, Wind } from 'lucide-react'
import { useVehicle } from '../store/VehicleContext'
import { Button, Card, PageHeader, SectionHeading, Toggle } from '../components/UI'

export default function Climate() {
  const { climateOn, setClimateOn, temperature, setTemperature, notify } = useVehicle()
  const [features, setFeatures] = useState({ precondition: false, front: true, rear: false, defrost: false, wheel: false })
  const [readyBy, setReadyBy] = useState('08:15')
  const toggle = key => setFeatures(current => ({ ...current, [key]: !current[key] }))
  const temp = amount => setTemperature(value => Math.min(28, Math.max(16, value + amount)))
  return <div>
    <PageHeader eyebrow="CABIN COMFORT" title="Climate" description="Set the perfect temperature before you step in." action={<span className={`climate-state ${climateOn ? 'climate-state-on' : ''}`}><i />{climateOn ? 'Running' : 'Standby'}</span>} />
    <div className="climate-layout">
      <Card className={`climate-dial-card ${climateOn ? 'climate-running' : ''}`}>
        <div className="cabin-top"><div className="eyebrow">CABIN TEMPERATURE</div><span className="cabin-condition"><SunMedium size={15} /> Outside 17°</span></div>
        <div className="temperature-dial"><div className="dial-ring"><div className="dial-inner"><span className="eyebrow">SET TO</span><strong>{temperature}<small>°C</small></strong><span className="temp-state">{climateOn ? 'Heating cabin' : 'Cabin climate'}</span></div></div><button className="temp-adjust temp-minus" onClick={() => temp(-1)} aria-label="Decrease temperature">−</button><button className="temp-adjust temp-plus" onClick={() => temp(1)} aria-label="Increase temperature">+</button></div>
        <div className="climate-range"><span>16°</span><span className="range-line"><i style={{ width: `${((temperature - 16) / 12) * 100}%` }} /></span><span>28°</span></div>
        <Button variant={climateOn ? 'secondary' : 'primary'} className="climate-main-button" onClick={() => { setClimateOn(!climateOn); notify(climateOn ? 'Climate turned off' : 'Cabin preconditioning started') }}><Fan size={17} />{climateOn ? 'Turn climate off' : 'Start climate'}</Button>
        <p className="climate-caption"><Snowflake size={13} /> Estimated range impact: <b>−2 km</b> over 30 min</p>
      </Card>
      <div className="climate-options">
        <Card className="climate-feature-card">
          <SectionHeading title="Comfort settings" />
          <div className="feature-row"><span className="feature-icon feature-blue"><Wind size={17} /></span><div className="feature-copy"><b>Precondition cabin</b><small>Warm or cool before departure</small></div><Toggle compact checked={features.precondition} label="Precondition cabin" onChange={() => toggle('precondition')} /></div>
          <div className="feature-row"><span className="feature-icon feature-orange"><Armchair size={17} /></span><div className="feature-copy"><b>Front seat heaters</b><small>Driver and passenger</small></div><Toggle compact checked={features.front} label="Front seat heaters" onChange={() => toggle('front')} /></div>
          <div className="feature-row"><span className="feature-icon feature-orange"><Armchair size={17} /></span><div className="feature-copy"><b>Rear seat heaters</b><small>All rear seats</small></div><Toggle compact checked={features.rear} label="Rear seat heaters" onChange={() => toggle('rear')} /></div>
          <div className="feature-row"><span className="feature-icon feature-blue"><Snowflake size={17} /></span><div className="feature-copy"><b>Defrost</b><small>Clear windshield and mirrors</small></div><Toggle compact checked={features.defrost} label="Defrost" onChange={() => toggle('defrost')} /></div>
          <div className="feature-row"><span className="feature-icon feature-orange"><Flame size={17} /></span><div className="feature-copy"><b>Steering wheel heat</b><small>Heated steering wheel</small></div><Toggle compact checked={features.wheel} label="Steering wheel heat" onChange={() => toggle('wheel')} /></div>
        </Card>
        <Card className="departure-card"><div className="departure-heading"><span className="departure-icon"><Clock3 size={17} /></span><div><b>Ready by</b><small>Climate starts automatically before you leave</small></div></div><div className="departure-controls"><select aria-label="Departure day"><option>Every weekday</option><option>Today</option><option>Every day</option></select><input aria-label="Ready by time" type="time" value={readyBy} onChange={event => setReadyBy(event.target.value)} /><button className="departure-save" aria-label="Save departure schedule" onClick={() => notify(`Departure set for ${readyBy}`)}>Save</button></div></Card>
      </div>
    </div>
    <Card className="cabin-status"><div className="cabin-status-car"><CarFront size={19} /></div><div><b>Cabin is comfortable</b><small>Air quality is excellent · 21° inside</small></div><span className="cabin-live"><i /> LIVE SENSORS</span></Card>
  </div>
}
