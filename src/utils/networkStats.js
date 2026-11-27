export function calculateNetworkStats(stations) {
  const totals = stations.reduce((stats, station) => ({
    stationCount: stats.stationCount + 1,
    totalChargers: stats.totalChargers + station.total,
    availableChargers: stats.availableChargers + station.available,
    cities: stats.cities.add(station.city)
  }), {
    stationCount: 0,
    totalChargers: 0,
    availableChargers: 0,
    cities: new Set()
  })

  return {
    stationCount: totals.stationCount,
    totalChargers: totals.totalChargers,
    availableChargers: totals.availableChargers,
    availabilityPercent: totals.totalChargers
      ? Math.round((totals.availableChargers / totals.totalChargers) * 100)
      : 0,
    cityCount: totals.cities.size
  }
}
