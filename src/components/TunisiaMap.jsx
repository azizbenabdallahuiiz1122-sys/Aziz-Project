import { useEffect, useRef, useState } from 'react'
import { AttributionControl, LngLatBounds, Map as LibreMap, Marker, setWorkerUrl } from 'maplibre-gl'
import mapWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import { LocateFixed, Minus, Plus } from 'lucide-react'

setWorkerUrl(mapWorkerUrl)

const styleUrl = 'https://tiles.openfreemap.org/styles/dark'
const tunisiaCenter = [9.55, 34.9]
const cityLabels = [
  { name: 'TUNIS', coordinates: [10.18, 36.81] },
  { name: 'BIZERTE', coordinates: [9.87, 37.27] },
  { name: 'HAMMAMET', coordinates: [10.62, 36.4] },
  { name: 'SOUSSE', coordinates: [10.64, 35.83] },
  { name: 'MONASTIR', coordinates: [10.83, 35.78] },
  { name: 'KAIROUAN', coordinates: [10.1, 35.68] },
  { name: 'SFAX', coordinates: [10.76, 34.74] },
  { name: 'GAFSA', coordinates: [8.78, 34.43] },
  { name: 'GABES', coordinates: [10.1, 33.88] },
  { name: 'DJERBA', coordinates: [10.86, 33.88] },
  { name: 'TOZEUR', coordinates: [8.13, 33.92] }
]

export default function TunisiaMap({ stations, selectedId, onSelect, myLocation, route }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const stationMarkersRef = useRef([])
  const locationMarkerRef = useRef(null)
  const [mapReady, setMapReady] = useState(false)
  const [tileError, setTileError] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return undefined

    const map = new LibreMap({
      container: containerRef.current,
      style: styleUrl,
      center: tunisiaCenter,
      zoom: 6,
      minZoom: 5,
      maxZoom: 15,
      attributionControl: false,
      scrollZoom: false,
      dragRotate: false,
      pitchWithRotate: false,
      maxPitch: 0
    })
    mapRef.current = map
    map.addControl(new AttributionControl({
      compact: true,
      customAttribution: '<a href="https://openfreemap.org/" target="_blank" rel="noreferrer">OpenFreeMap</a> · © <a href="https://www.openmaptiles.org/" target="_blank" rel="noreferrer">OpenMapTiles</a> · Data from © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'
    }), 'bottom-right')

    map.on('style.load', () => {
      for (const layer of map.getStyle().layers || []) {
        if (layer.type === 'symbol') map.setLayoutProperty(layer.id, 'visibility', 'none')
      }
    })
    map.on('load', () => {
      setMapReady(true)
      setTileError(false)
      for (const city of cityLabels) {
        const label = document.createElement('span')
        label.className = 'english-city-label'
        label.textContent = city.name
        label.setAttribute('aria-hidden', 'true')
        label.style.pointerEvents = 'none'
        new Marker({ element: label, anchor: 'left', offset: [7, 0] }).setLngLat(city.coordinates).addTo(map)
      }
    })
    map.on('error', () => setTileError(true))

    return () => {
      stationMarkersRef.current.forEach(marker => marker.remove())
      locationMarkerRef.current?.remove()
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return undefined
    stationMarkersRef.current.forEach(marker => marker.remove())
    stationMarkersRef.current = stations.map(station => {
      const state = station.available === 0 ? 'unavailable' : station.available <= 1 ? 'limited' : 'available'
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `map-station-marker marker-${state}${selectedId === station.id ? ' marker-selected' : ''}`
      button.setAttribute('aria-label', `${station.name}, ${station.city}: ${station.available} of ${station.total} chargers available`)
      button.title = `${station.name} · ${station.available}/${station.total} available`
      button.addEventListener('click', () => onSelect(station.id))
      const markerDot = document.createElement('span')
      markerDot.setAttribute('aria-hidden', 'true')
      button.append(markerDot)
      return new Marker({ element: button, anchor: 'bottom' })
        .setLngLat([station.longitude, station.latitude])
        .addTo(map)
    })
    return () => stationMarkersRef.current.forEach(marker => marker.remove())
  }, [stations, selectedId, onSelect, mapReady])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return
    const selectedStation = stations.find(station => station.id === selectedId)
    if (selectedStation) {
      map.flyTo({ center: [selectedStation.longitude, selectedStation.latitude], zoom: Math.max(map.getZoom(), 8), duration: 450 })
    } else if (myLocation) {
      map.flyTo({ center: [myLocation.longitude, myLocation.latitude], zoom: Math.max(map.getZoom(), 9), duration: 450 })
    }
  }, [stations, selectedId, myLocation, mapReady])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return
    locationMarkerRef.current?.remove()
    locationMarkerRef.current = null
    if (myLocation) {
      const marker = document.createElement('span')
      marker.className = 'map-user-location'
      marker.title = 'Your location (kept on this device)'
      locationMarkerRef.current = new Marker({ element: marker, anchor: 'center' })
        .setLngLat([myLocation.longitude, myLocation.latitude])
        .addTo(map)
    }
  }, [myLocation, mapReady])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return

    if (!route?.coordinates?.length) {
      if (map.getLayer('active-route-line')) map.removeLayer('active-route-line')
      if (map.getLayer('active-route-casing')) map.removeLayer('active-route-casing')
      if (map.getSource('active-route')) map.removeSource('active-route')
      return
    }

    const feature = {
      type: 'Feature',
      properties: {},
      geometry: { type: 'LineString', coordinates: route.coordinates }
    }
    const source = map.getSource('active-route')
    if (source && 'setData' in source) source.setData(feature)
    else map.addSource('active-route', { type: 'geojson', data: feature })
    if (!map.getLayer('active-route-casing')) {
      map.addLayer({
        id: 'active-route-casing',
        type: 'line',
        source: 'active-route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#131821', 'line-width': 9, 'line-opacity': .88 }
      })
      map.addLayer({
        id: 'active-route-line',
        type: 'line',
        source: 'active-route',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#99a4ff', 'line-width': 5, 'line-opacity': .98 }
      })
    }

    const bounds = route.coordinates.reduce(
      (value, coordinate) => value.extend(coordinate),
      new LngLatBounds(route.coordinates[0], route.coordinates[0])
    )
    map.fitBounds(bounds, { padding: { top: 74, right: 70, bottom: 74, left: 70 }, maxZoom: 10, duration: 500 })
  }, [route, mapReady])

  const zoom = amount => mapRef.current?.zoomTo(mapRef.current.getZoom() + amount, { duration: 180 })
  const reset = () => mapRef.current?.flyTo({ center: tunisiaCenter, zoom: 6, duration: 350 })

  return <div className="tunisia-map" aria-label="Interactive OpenStreetMap of Tunisia with charging locations">
    <div ref={containerRef} className="maplibre-map" role="application" aria-label="Interactive map. Use the station directory to navigate locations with a keyboard." />
    <div className="map-controls" aria-label="Map controls">
      <button type="button" onClick={() => zoom(1)} aria-label="Zoom in"><Plus size={16} /></button>
      <button type="button" onClick={() => zoom(-1)} aria-label="Zoom out"><Minus size={16} /></button>
      <span />
      <button type="button" onClick={reset} aria-label="Reset map to Tunisia"><LocateFixed size={15} /></button>
    </div>
    {tileError && <div className="map-tile-warning" role="status">Map service unavailable. Station details remain available below.</div>}
  </div>
}
