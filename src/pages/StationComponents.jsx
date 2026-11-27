import { ArrowUpRight, BatteryCharging, Clock3, MapPin, Navigation, PlugZap, X, Zap } from 'lucide-react'
import { Button } from '../components/UI'
import { Link } from 'react-router-dom'

export function PageHeader({ eyebrow, title, description, action }) {
  return <div className="public-page-heading"><div><span className="public-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action && <div className="public-heading-action">{action}</div>}</div>
}

export function StationCard({ station, selected, onSelect, onDirections }) {
  const status = station.available === 0 ? 'Unavailable' : station.available <= 1 ? 'Limited' : 'Available'
  const statusClass = station.available === 0 ? 'station-offline' : station.available <= 1 ? 'station-limited' : ''
  return <article className={`station-result ${statusClass} ${selected ? 'station-result-selected' : ''}`}>
    <button className="station-result-main" onClick={onSelect} aria-pressed={selected}>
      <span className={`station-status-mark ${station.available === 0 ? 'status-offline' : station.available <= 1 ? 'status-limited' : ''}`}><Zap size={15} fill="currentColor" /></span>
      <span className="station-result-copy"><span className="station-result-title">{station.name}</span><span className="station-result-place"><MapPin size={12} />{station.city} <i /> {station.region}</span></span>
      <span className="station-result-chevron"><ArrowUpRight size={15} /></span>
    </button>
    <div className="station-result-bottom">
      <span className={`availability-text ${station.available === 0 ? 'availability-offline' : station.available <= 1 ? 'availability-limited' : ''}`}><i />{status} · {station.available}/{station.total}</span>
      <span className="station-result-power"><PlugZap size={12} />{station.maxPower} kW</span>
      <span className="station-result-connector">{station.fast ? 'DC fast' : 'AC'}</span>
      <button className="station-directions" onClick={onDirections} aria-label={`Get directions to ${station.name}`}><Navigation size={13} /></button>
    </div>
  </article>
}

export function StationDetails({ station, onClose, onDirections }) {
  const available = station.available === 0 ? 'No chargers available' : `${station.available} of ${station.total} chargers available`
  return <div className="station-detail-card" role="region" aria-label={`Details for ${station.name}`}>
    <div className="detail-top"><span className="detail-icon"><BatteryCharging size={17} /></span><div><span className="public-eyebrow">{station.city} · {station.region}</span><h3>{station.name}</h3></div><button onClick={onClose} className="detail-close" aria-label="Close station details"><X size={16} /></button></div>
    <div className="detail-address"><MapPin size={13} />{station.address}</div>
    <div className="detail-status-line"><span className={`availability-text ${station.available === 0 ? 'availability-offline' : station.available <= 1 ? 'availability-limited' : ''}`}><i />{available}</span><span>{station.maxPower} kW max</span></div>
    <span className="detail-spec-label">CONNECTORS</span>
    <div className="detail-connector-list">{station.connectors.map(connector => <span key={connector}>{connector}</span>)}</div>
    <div className="detail-extra"><span><Clock3 size={13} />{station.hours}</span><b>{station.fast ? 'DC fast' : 'AC charging'}</b></div>
    <div className="detail-price">{station.price}</div>
    <Button className="detail-directions" onClick={onDirections}><Navigation size={14} />Get directions</Button>
    <Link className="detail-track-link" to={`/charge?station=${station.id}`}><BatteryCharging size={14} />Track a charging session</Link>
  </div>
}

export function RoutePanel({ route, loading = false, error, onClose }) {
  if (loading) return <div className="route-panel route-panel-loading" role="status"><span className="map-loading-pulse" /><div><b>Calculating driving route…</b><small>Requesting directions from the public OSRM router.</small></div><button onClick={onClose} aria-label="Cancel route request"><X size={15} /></button></div>
  if (error) return <div className="route-panel route-panel-error" role="status"><div><span className="route-panel-label">ROUTE UNAVAILABLE</span><h3>{error.station.name}</h3><p>Could not calculate this route right now.</p></div><a href={error.fallbackHref} target="_blank" rel="noreferrer">Open OpenStreetMap directions <ArrowUpRight size={13} /></a><button onClick={onClose} aria-label="Close route information"><X size={15} /></button></div>
  if (!route) return null
  return <div className="route-panel" role="region" aria-label={`Route to ${route.stationName}`}>
    <div className="route-panel-heading"><span className="route-icon"><Navigation size={15} /></span><div><span className="route-panel-label">DRIVING ROUTE</span><h3>{route.stationName}</h3></div><button onClick={onClose} aria-label="Clear route"><X size={15} /></button></div>
    <div className="route-summary"><span><b>{route.distanceKm.toFixed(1)} km</b><small>distance</small></span><i /><span><b>{route.durationMinutes} min</b><small>estimated drive</small></span></div>
    <div className="route-origin">From <b>{route.originLabel}</b></div>
    <details className="route-steps"><summary>Turn-by-turn directions <span>{route.steps.length} steps</span></summary><ol>{route.steps.slice(0, 8).map((step, index) => <li key={`${index}-${step.instruction}`}><span>{index + 1}</span><div><b>{step.instruction}</b><small>{step.distance}</small></div></li>)}</ol>{route.steps.length > 8 && <small className="more-route-steps">First 8 steps shown; follow your navigation app for the full route.</small>}</details>
    <p className="route-privacy-note">This request shares the selected start and station coordinates with the OSRM routing service to calculate directions.</p>
  </div>
}
