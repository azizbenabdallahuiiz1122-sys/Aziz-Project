# voltx by AZIZ — Tunisia Public Charging Map
## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

## Features

- Public station finder and browsable station directory
- No-API-key OpenStreetMap-based basemap with selectable station markers, drag/pinch navigation, and zoom controls
- Search by city, station, or region; filter by region, availability, and fast charging
- Station detail cards with connector types, sample availability, hours, and indicative pricing
- Optional browser geolocation; location is only shared with the public OSRM router when you explicitly request directions
- Driving directions are drawn on the map with English turn steps; Tunis city centre is used as the clearly labelled default starting point
- A manual charging-session simulator tracks estimated battery percentage, energy added, and time to target; it is not connected to a real vehicle
- Responsive sidebar, mobile navigation, visible keyboard focus, reduced-motion support, and no sign-in wall
- English-only city labels and visible OpenFreeMap/OpenMapTiles/OpenStreetMap attribution

**Data notice:** Locations, charger availability, prices, and charging-session values are illustrative demo data. This preview is not a live or authoritative station feed; verify real-world information with local operators before travelling.

The map style and tiles require an internet connection and are provided by OpenFreeMap. Directions use the public OSRM routing service and require an internet connection. The sample station directory remains available if tiles cannot load.
