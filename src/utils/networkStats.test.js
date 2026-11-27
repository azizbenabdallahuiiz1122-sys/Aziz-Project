import assert from 'node:assert/strict'
import test from 'node:test'
import { tunisiaStations } from '../data/tunisiaStations.js'
import { calculateNetworkStats } from './networkStats.js'

test('calculates network indicators from station records', () => {
  const stats = calculateNetworkStats([
    { total: 4, available: 3, maxPower: 120, fast: true, city: 'Tunis', region: 'North' },
    { total: 2, available: 0, maxPower: 22, fast: false, city: 'Sfax', region: 'South' }
  ])

  assert.deepEqual(stats, {
    stationCount: 2,
    totalChargers: 6,
    availableChargers: 3,
    availabilityPercent: 50,
    cityCount: 2
  })
})

test('returns zero-valued indicators for an empty network', () => {
  assert.deepEqual(calculateNetworkStats([]), {
    stationCount: 0,
    totalChargers: 0,
    availableChargers: 0,
    availabilityPercent: 0,
    cityCount: 0
  })
})

test('aggregates the Tunisia station demo records', () => {
  assert.deepEqual(calculateNetworkStats(tunisiaStations), {
    stationCount: 12,
    totalChargers: 53,
    availableChargers: 28,
    availabilityPercent: 53,
    cityCount: 11
  })
})
