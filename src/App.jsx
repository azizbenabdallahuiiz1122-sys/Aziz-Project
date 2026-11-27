import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, ArrowRight, BatteryCharging, ChevronRight, CircleHelp, Compass, Gauge, Map, MapPin, Search, ShieldCheck, Zap } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { tunisiaStations, tunisianRegions } from './data/tunisiaStations'
import ChargeTracker from './pages/ChargeTracker'
import { PageHeader, RoutePanel, StationCard, StationDetails } from './pages/StationComponents'
import { calculateNetworkStats } from './utils/networkStats'

const TunisiaMap = lazy(() => import('./components/TunisiaMap'))
const routeTitles = { '/': 'Explore map', '/stations': 'Station directory', '/network': 'Our network', '/charge': 'Charge tracker' }

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('All Tunisia')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [fastOnly, setFastOnly] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [toast, setToast] = useState('')
  const [myLocation, setMyLocation] = useState(null)
  const [locating, setLocating] = useState(false)
  const [route, setRoute] = useState(null)
  const [routeError, setRouteError] = useState(null)
  const [routeLoading, setRouteLoading] = useState(false)
  const routeRequestId = useRef(0)

  const filteredStations = useMemo(() => tunisiaStations.filter(station => {
      const text = `${station.name} ${station.city} ${station.region} ${station.address}`.toLowerCase()
      return text.includes(query.toLowerCase())
        && (region === 'All Tunisia' || station.region === region)
        && (!availableOnly || station.available > 0)
        && (!fastOnly || station.fast)
    }), [query, region, availableOnly, fastOnly])
  const selectedStation = filteredStations.find(station => station.id === selectedId) || null
  const activeTitle = routeTitles[location.pathname] || routeTitles['/']
  const notify = message => {
    setToast(message)
    window.setTimeout(() => setToast(current => current === message ? '' : current), 2600)
  }
  const locateMe = () => {
    if (!navigator.geolocation) {
      notify('Location services are not available in this browser.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      position => {
        setMyLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude })
        setLocating(false)
        notify('Your location is shown on the map.')
      },
      () => {
        setLocating(false)
        notify('Location permission was not granted. You can still browse all stations.')
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    )
  }

  const requestDirections = async station => {
    if (routeLoading) return
    const requestId = ++routeRequestId.current
    const origin = myLocation
      ? { ...myLocation, label: 'Your current location' }
      : { latitude: 36.8065, longitude: 10.1815, label: 'Tunis city centre (default)' }
    const coordinates = `${origin.longitude},${origin.latitude};${station.longitude},${station.latitude}`
    const fallbackHref = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${encodeURIComponent(`${origin.latitude},${origin.longitude};${station.latitude},${station.longitude}`)}`
    setSelectedId(station.id)
    setRoute(null)
    setRouteError(null)
    setRouteLoading(true)
    navigate('/')
    try {
      const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=true`)
      if (!response.ok) throw new Error(`Routing service returned ${response.status}`)
      const data = await response.json()
      const result = data.routes?.[0]
      if (data.code !== 'Ok' || !result?.geometry?.coordinates?.length) throw new Error('No driving route returned')
      if (requestId !== routeRequestId.current) return
      const steps = (result.legs || []).flatMap(leg => leg.steps || []).map(step => {
        const type = step.maneuver?.type
        const direction = step.maneuver?.modifier?.replaceAll('-', ' ') || ''
        const instructions = {
          depart: `Start${direction ? ` ${direction}` : ''}`,
          turn: `Turn${direction ? ` ${direction}` : ''}`,
          continue: `Continue${direction ? ` ${direction}` : ''}`,
          merge: `Merge${direction ? ` ${direction}` : ''}`,
          fork: `Take the fork${direction ? ` ${direction}` : ''}`,
          'on ramp': 'Take the ramp',
          'off ramp': 'Exit the ramp',
          'end of road': `At the end of the road${direction ? `, turn ${direction}` : ''}`,
          roundabout: 'Enter the roundabout',
          rotary: 'Enter the rotary',
          'exit roundabout': 'Exit the roundabout',
          arrive: 'Arrive at the charging station'
        }
        return {
          instruction: instructions[type] || 'Continue on the route',
          distance: step.distance >= 1000 ? `${(step.distance / 1000).toFixed(1)} km` : `${Math.round(step.distance)} m`
        }
      })
      setRoute({
        stationName: station.name,
        originLabel: origin.label,
        coordinates: result.geometry.coordinates,
        distanceKm: result.distance / 1000,
        durationMinutes: Math.max(1, Math.round(result.duration / 60)),
        steps
      })
    } catch (error) {
      if (requestId !== routeRequestId.current) return
      console.error('Unable to calculate station directions:', error)
      setRouteError({ station, originLabel: origin.label, fallbackHref })
      notify('Could not calculate the route. An OpenStreetMap fallback is available.')
    } finally {
      if (requestId === routeRequestId.current) setRouteLoading(false)
    }
  }

  const clearRoute = () => {
    routeRequestId.current += 1
    setRoute(null)
    setRouteError(null)
    setRouteLoading(false)
    setSelectedId(null)
  }

  const directory = <div className="directory-list" aria-live="polite">
    {filteredStations.length
      ? filteredStations.map(station => <StationCard key={station.id} station={station} selected={selectedId === station.id} onSelect={() => setSelectedId(station.id)} onDirections={() => requestDirections(station)} />)
      : <div className="empty-results"><Search size={22} /><strong>No matching stations</strong><span>Try a different city or clear the filters.</span><button onClick={() => { setQuery(''); setRegion('All Tunisia'); setAvailableOnly(false); setFastOnly(false) }}>Clear filters</button></div>}
  </div>

  return <div className="public-app">
    <aside className="public-sidebar">
      <Link to="/" className="public-brand" aria-label="voltx by AZIZ home"><span className="brand-symbol"><Zap size={19} fill="currentColor" /></span><span className="brand-name">volt<span className="brand-period">x</span></span><span className="brand-by">by AZIZ</span></Link>
      <div className="public-sidebar-label">TUNISIA NETWORK</div>
      <div className="network-status-card"><span className="network-icon"><MapPin size={17} /></span><div><b>Built for Tunisia</b><small>One map. Every driver.</small></div><i /></div>
      <nav className="public-nav" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `public-nav-link ${isActive ? 'public-nav-active' : ''}`}><Map size={17} /><span>Explore map</span></NavLink>
        <NavLink to="/stations" className={({ isActive }) => `public-nav-link ${isActive ? 'public-nav-active' : ''}`}><BatteryCharging size={17} /><span>Station directory</span><span className="nav-count">{tunisiaStations.length}</span></NavLink>
        <NavLink to="/charge" className={({ isActive }) => `public-nav-link ${isActive ? 'public-nav-active' : ''}`}><Gauge size={17} /><span>Charge tracker</span></NavLink>
        <NavLink to="/network" className={({ isActive }) => `public-nav-link ${isActive ? 'public-nav-active' : ''}`}><Activity size={17} /><span>About the network</span></NavLink>
      </nav>
      <div className="sidebar-bottom">
        <div className="public-info-card"><span><ShieldCheck size={17} /></span><div><b>Open to everyone</b><p>No sign-in, vehicle, or subscription needed to explore the map.</p></div></div>
        <div className="sidebar-credit"><span className="avatar-mark">AZ</span><div><b>voltx by AZIZ</b><small>Tunisia charging guide</small></div></div>
      </div>
    </aside>

    <div className="public-main">
      <header className="public-topbar">
        <div className="mobile-wordmark"><span className="brand-symbol"><Zap size={16} fill="currentColor" /></span><b>volt<span className="brand-period">x</span></b><span className="brand-by">by AZIZ</span></div>
        <div className="top-crumb"><span>Tunisia</span><ChevronRight size={13} /><b>{activeTitle}</b></div>
        <div className="topbar-right"><span className="open-badge"><i /> OPEN ACCESS</span><button className="help-button" onClick={() => notify('This community guide is free to browse—no account needed.')} aria-label="About this public guide"><CircleHelp size={17} /></button></div>
      </header>

      <main className="public-content">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <Routes>
              <Route path="/" element={
                <div>
                  <PageHeader eyebrow="EV CHARGING · TUNISIA" title={<>Find a charge, <span>anywhere.</span></>} description="Explore the charging network from Tunis to Djerba. No account needed." action={<button className="location-button" onClick={locateMe} disabled={locating}><Compass size={15} />{locating ? 'Finding you…' : 'Use my location'}</button>} />
                  <NetworkStats />
                  <div className="finder-toolbar">
                    <label className="search-field"><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search a city, station, or region…" aria-label="Search stations by city, station, or region" /></label>
                    <label className="region-select-wrap"><MapPin size={14} /><select aria-label="Filter by region" value={region} onChange={event => setRegion(event.target.value)}><option>All Tunisia</option>{tunisianRegions.map(item => <option key={item}>{item}</option>)}</select></label>
                  </div>
                  <div className="filter-bar">
                    <span className="filter-label">FILTERS</span>
                    <button className={`filter-chip ${availableOnly ? 'filter-chip-active' : ''}`} onClick={() => setAvailableOnly(!availableOnly)} aria-pressed={availableOnly}><i className="available-dot" />Available now</button>
                    <button className={`filter-chip ${fastOnly ? 'filter-chip-active' : ''}`} onClick={() => setFastOnly(!fastOnly)} aria-pressed={fastOnly}><Zap size={13} />Fast charging</button>
                    <span className="filter-result">{filteredStations.length} locations</span>
                  </div>
                  <div className="explorer-layout">
                    <section className="station-panel" aria-label="Charging station results">
                      <div className="panel-heading"><div><h2>Nearby stations</h2><span>{filteredStations.length} places across Tunisia</span></div><Link to="/stations" className="panel-link">View all <ArrowRight size={14} /></Link></div>
                      {directory}
                    </section>
                    <section className="map-panel" id="map" aria-label="Map of charging stations in Tunisia">
                      <div className="map-heading"><div><span className="map-live-dot" /><b>TUNISIA</b><span className="map-zoom-label">OpenStreetMap · English labels</span></div><button className="map-fullscreen" onClick={() => document.querySelector('.map-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' })} aria-label="Center the map"><Compass size={15} /></button></div>
                      <Suspense fallback={<div className="map-loading" role="status"><span className="map-loading-pulse" />Loading OpenStreetMap…</div>}>
                        <TunisiaMap stations={filteredStations} selectedId={selectedId} onSelect={setSelectedId} myLocation={myLocation} route={route} />
                      </Suspense>
                      {selectedStation && !route && !routeError && !routeLoading && <StationDetails station={selectedStation} onClose={() => setSelectedId(null)} onDirections={() => requestDirections(selectedStation)} />}
                      {(route || routeError || routeLoading) && <RoutePanel route={route} error={routeError} loading={routeLoading} onClose={clearRoute} />}
                      <div className="map-legend"><span><i className="legend-available" />Available</span><span><i className="legend-limited" />Limited</span><span><i className="legend-offline" />Unavailable</span><span className="map-demo-note">Sample data · OSM map</span></div>
                    </section>
                  </div>
                  <div className="explore-note"><ShieldCheck size={15} /><span>voltx by AZIZ is a free community guide. Station locations and availability shown here are sample data and should be confirmed with local operators.</span></div>
                </div>
              } />
              <Route path="/stations" element={
                <div>
                  <PageHeader eyebrow="TUNISIA CHARGING DIRECTORY" title={<>Every stop, <span>in one place.</span></>} description="Browse sample charging locations across the country." action={<Link className="location-button" to="/"><Map size={15} />Open map</Link>} />
                  <NetworkStats />
                  <div className="directory-toolbar">
                    <label className="search-field"><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search stations or cities…" aria-label="Search stations" /></label>
                    <label className="region-select-wrap"><MapPin size={14} /><select aria-label="Filter by region" value={region} onChange={event => setRegion(event.target.value)}><option>All Tunisia</option>{tunisianRegions.map(item => <option key={item}>{item}</option>)}</select></label>
                    <button className={`filter-chip ${availableOnly ? 'filter-chip-active' : ''}`} onClick={() => setAvailableOnly(!availableOnly)} aria-pressed={availableOnly}><i className="available-dot" />Available now</button>
                    <button className={`filter-chip ${fastOnly ? 'filter-chip-active' : ''}`} onClick={() => setFastOnly(!fastOnly)} aria-pressed={fastOnly}><Zap size={13} />Fast charging</button>
                  </div>
                  <div className="directory-page-heading"><div><h2>Charging locations</h2><span>{filteredStations.length} sample stations · 24/7 status demo</span></div><span className="directory-sort"><Activity size={13} />Sorted by region</span></div>
                  <div className="directory-grid">{filteredStations.length ? filteredStations.map(station => <StationCard key={station.id} station={station} selected={selectedId === station.id} onSelect={() => setSelectedId(selectedId === station.id ? null : station.id)} onDirections={() => requestDirections(station)} />) : <div className="empty-results"><Search size={22} /><strong>No matching stations</strong><span>Try a different city or clear the filters.</span><button onClick={() => { setQuery(''); setRegion('All Tunisia'); setAvailableOnly(false); setFastOnly(false) }}>Clear filters</button></div>}</div>
                  {selectedStation && <StationDetails station={selectedStation} onClose={() => setSelectedId(null)} onDirections={() => requestDirections(selectedStation)} />}
                  <div className="explore-note"><ShieldCheck size={15} /><span>Sample locations and charger availability are for demonstration. Please verify details with local operators.</span></div>
                </div>
              } />
              <Route path="/charge" element={<ChargeTracker />} />
              <Route path="/network" element={<NetworkPage />} />
              <Route path="*" element={<PageHeader eyebrow="NOT FOUND" title="Page not found" description="Head back to the Tunisia charging map." action={<Link className="location-button" to="/"><Map size={15} />Open map</Link>} />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <footer className="public-footer"><span>VOLTX BY AZIZ <i /> FREE COMMUNITY GUIDE</span><span>Built for every road, every driver.</span></footer>
    </div>
    <MobileNav />
    <AnimatePresence>{toast && <motion.div className="public-toast" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><span className="toast-check"><ShieldCheck size={14} /></span>{toast}</motion.div>}</AnimatePresence>
  </div>
}

function NetworkStats() {
  const stats = calculateNetworkStats(tunisiaStations)
  return <div className="network-stats" aria-label="Sample network summary">
    <div className="network-stat"><span className="network-stat-icon"><MapPin size={16} /></span><div><b>{stats.stationCount}</b><small>Sample locations</small></div></div>
    <div className="network-stat"><span className="network-stat-icon stat-green"><BatteryCharging size={16} /></span><div><b>{stats.availableChargers} / {stats.totalChargers}</b><small>Available / total chargers</small></div></div>
    <div className="network-stat"><span className="network-stat-icon stat-blue"><Activity size={16} /></span><div><b>{stats.availabilityPercent}%</b><small>Network availability</small></div></div>
    <div className="network-stat public-access-stat"><span className="network-stat-icon stat-soft"><Compass size={16} /></span><div><b>{stats.cityCount}</b><small>Cities represented</small></div></div>
  </div>
}

function NetworkPage() {
  return <div>
    <PageHeader eyebrow="BUILT FOR EVERY DRIVER" title={<>A clearer view of <span>EV charging.</span></>} description="A free, simple guide to help drivers find charging points throughout Tunisia." action={<Link to="/" className="location-button"><Map size={15} />Explore map</Link>} />
    <div className="network-intro-card"><div className="intro-glow" /><div className="intro-icon"><Zap size={24} fill="currentColor" /></div><div className="eyebrow">WELCOME TO VOLTX BY AZIZ</div><h2>Charging should be <span>easy to find.</span></h2><p>voltx by AZIZ is a public community guide for discovering electric vehicle charging locations across Tunisia. Browse the map, compare connector types, and check sample availability—all without an account.</p><Link to="/" className="button-primary">Explore the map <ArrowRight size={15} /></Link></div>
    <div className="network-values" id="about"><article><span className="value-icon"><MapPin size={18} /></span><h3>Made for local roads</h3><p>From the north coast to the southern oases, explore sample charging locations across the regions of Tunisia.</p></article><article><span className="value-icon value-green"><ShieldCheck size={18} /></span><h3>Open to everyone</h3><p>No account, subscription, vehicle connection, or app install required. Start exploring from any device.</p></article><article><span className="value-icon value-violet"><Activity size={18} /></span><h3>Transparent by design</h3><p>Sample locations and availability are labelled clearly. Always confirm live status with the station operator.</p></article></div>
    <div className="explore-note network-warning"><ShieldCheck size={15} /><span>This preview uses illustrative sample stations. It is not an authoritative or live list of public charging infrastructure.</span></div>
  </div>
}

function MobileNav() {
  return <nav className="public-bottom-nav" aria-label="Mobile navigation">
    <NavLink to="/" end className={({ isActive }) => isActive ? 'bottom-nav-active' : ''}><Map size={19} /><span>Map</span></NavLink>
    <NavLink to="/stations" className={({ isActive }) => isActive ? 'bottom-nav-active' : ''}><BatteryCharging size={19} /><span>Stations</span></NavLink>
    <NavLink to="/charge" className={({ isActive }) => isActive ? 'bottom-nav-active' : ''}><Gauge size={19} /><span>Charge</span></NavLink>
    <NavLink to="/network" className={({ isActive }) => isActive ? 'bottom-nav-active' : ''}><Activity size={19} /><span>Network</span></NavLink>
  </nav>
}
