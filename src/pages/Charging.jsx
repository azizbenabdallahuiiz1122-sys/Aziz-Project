import { useState } from 'react'
import { BatteryCharging, Clock3, MapPin, Navigation, PlugZap, ReceiptText, Zap } from 'lucide-react'
import { stations, transactions } from '../data/mockData'
import { useVehicle } from '../store/VehicleContext'
import { Button, Card, Gauge, PageHeader, Pill, SectionHeading } from '../components/UI'

export default function Charging() {
  const { battery, charging, toggleCharging, chargeLimit, setChargeLimit, notify } = useVehicle()
  const [filter, setFilter] = useState('All')
  const [scheduledTime, setScheduledTime] = useState('23:30')
  const filtered = stations.filter(item => filter === 'Fast' ? item.type === 'DC fast' : filter === 'Available' ? !item.free.startsWith('0') : filter === 'Free parking' ? item.price === '$0.18' : true)
  return <div>
    <PageHeader eyebrow="ENERGY MANAGEMENT" title="Smart charging" description="Charge on your terms, wherever you go." action={<span className="live-tag"><i /> LIVE</span>} />
    <div className="charging-layout">
      <div className="charging-main">
        <Card className="session-card">
          <div className="session-heading"><div><div className="eyebrow">CURRENT SESSION</div><h2>{charging ? 'Charging in progress' : 'Ready to charge'}</h2></div><span className={`session-status ${charging ? 'session-live' : ''}`}><i />{charging ? 'ACTIVE' : 'STANDBY'}</span></div>
          <div className="session-content"><Gauge value={battery} size={158} label="BATTERY" /><div className="session-metrics"><div><span className="eyebrow">CHARGE RATE</span><strong>{charging ? '128' : '—'} <small>kW</small></strong><span>{charging ? 'DC fast charging' : 'Connect to a charger'}</span></div><div><span className="eyebrow">TIME TO LIMIT</span><strong>{charging ? '18' : '—'} <small>min</small></strong><span>To {chargeLimit}% charge limit</span></div></div></div>
          <div className="session-progress"><div><span>Energy added <b>{charging ? '12.8 kWh' : '0.0 kWh'}</b></span><span>Cost <b>{charging ? '$4.35' : '$0.00'}</b></span></div><span className="range-line"><i style={{ width: `${battery}%` }} /></span></div>
          <Button variant={charging ? 'danger' : 'primary'} className="session-button" onClick={toggleCharging}><BatteryCharging size={17} />{charging ? 'Stop charging' : 'Start charging'}</Button>
          <div className="charge-settings"><div><span>Charge limit</span><strong>{chargeLimit}%</strong></div><input aria-label="Charge limit" type="range" min="50" max="100" step="1" value={chargeLimit} onChange={event => setChargeLimit(Number(event.target.value))} /><div className="slider-labels"><span>50%</span><span>100%</span></div></div>
          <div className="schedule-line"><span className="schedule-icon"><Clock3 size={16} /></span><div><b>Scheduled charging</b><small>Start at {new Date(`2000-01-01T${scheduledTime}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} · Off-peak rates</small></div><input className="schedule-time" aria-label="Scheduled charging start time" type="time" value={scheduledTime} onChange={event => setScheduledTime(event.target.value)} /></div>
        </Card>
        <Card className="stations-card">
          <SectionHeading title="Nearby stations" action={<button className="text-link" onClick={() => notify('Showing stations near your vehicle')}>Map view <Navigation size={14} /></button>} />
          <div className="filter-row">{['All', 'Fast', 'Available', 'Free parking'].map(option => <Pill key={option} active={filter === option} onClick={() => setFilter(option)}>{option}</Pill>)}</div>
          <div className="station-list">{filtered.map((station, index) => <div className="station-row" key={station.name}><span className={`station-icon station-${station.color}`}><Zap size={17} /></span><div className="station-details"><strong>{station.name}</strong><small><MapPin size={12} />{station.distance} · {station.address}</small></div><div className="station-meta"><b>{station.free}</b><small>{station.power} · {station.type}</small></div><div className="station-price"><b>{station.price}</b><small>/ kWh</small></div><button className="station-arrow" aria-label={`Directions to ${station.name}`} onClick={() => notify(`Directions to ${station.name}`)}><Navigation size={16} /></button></div>)}</div>
          {filtered.length === 0 && <p className="no-results">No stations match this filter.</p>}
        </Card>
      </div>
      <div className="charging-side">
        <Card className="charge-summary"><div className="eyebrow">THIS MONTH</div><strong className="summary-amount">$82<span>.42</span></strong><div className="summary-caption"><span className="summary-trend">↓ 12%</span> vs last month</div><div className="summary-divider" /><div className="summary-line"><span>Sessions</span><b>8</b></div><div className="summary-line"><span>Energy delivered</span><b>246 kWh</b></div><div className="summary-line"><span>Avg. cost</span><b>$0.33 / kWh</b></div></Card>
        <Card className="history-card"><SectionHeading title="Recent sessions" action={<button className="text-link" onClick={() => notify('Full charging history opened')}>See all</button>} /><div className="history-list">{transactions.filter(t => t.kind === 'Charging').slice(0, 4).map(transaction => <div className="history-row" key={transaction.id}><span className="history-icon"><PlugZap size={16} /></span><div><b>{transaction.title}</b><small>{transaction.date} · {transaction.energy}</small></div><strong>${Math.abs(transaction.amount).toFixed(2)}</strong></div>)}</div><button className="receipt-link" onClick={() => notify('Receipt details opened')}><ReceiptText size={15} />View session receipts</button></Card>
        <div className="charging-tip"><span><Zap size={17} /></span><p><b>Charge smarter</b>Charging after 11 PM can save you up to 30% on your electricity bill.</p></div>
      </div>
    </div>
  </div>
}
