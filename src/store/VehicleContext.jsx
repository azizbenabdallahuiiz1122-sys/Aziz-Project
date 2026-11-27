import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { simulateRequest } from '../data/mockApi'

const VehicleContext = createContext(null)
const getSaved = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value) } catch { return fallback }
}
const persist = (key, value) => localStorage.setItem(key, JSON.stringify(value))
export function VehicleProvider({ children }) {
  const [battery, setBattery] = useState(78)
  const [charging, setCharging] = useState(false)
  const [chargeLimit, setChargeLimit] = useState(getSaved('volt-charge-limit', 80))
  const [units, setUnits] = useState(getSaved('volt-units', 'km'))
  const [theme, setTheme] = useState(getSaved('volt-theme', 'dark'))
  const [wallet, setWallet] = useState(getSaved('volt-wallet', 128.40))
  const [vehicle, setVehicle] = useState(getSaved('volt-vehicle', 'Model S · Long Range'))
  const [locked, setLocked] = useState(true)
  const [climateOn, setClimateOn] = useState(false)
  const [temperature, setTemperature] = useState(21)
  const [toast, setToast] = useState('')

  useEffect(() => persist('volt-charge-limit', chargeLimit), [chargeLimit])
  useEffect(() => persist('volt-units', units), [units])
  useEffect(() => persist('volt-theme', theme), [theme])
  useEffect(() => persist('volt-wallet', wallet), [wallet])
  useEffect(() => persist('volt-vehicle', vehicle), [vehicle])
  useEffect(() => {
    if (!charging) return undefined
    const timer = setInterval(() => setBattery(current => Math.min(current + 0.1, chargeLimit)), 5000)
    return () => clearInterval(timer)
  }, [charging, chargeLimit])
  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const notify = message => setToast(message)
  const toggleCharging = async () => {
    await simulateRequest(null, 450)
    setCharging(value => !value)
    notify(charging ? 'Charging session ended' : 'Charging session started')
  }
  const toggleLock = async () => {
    await simulateRequest(null, 300)
    setLocked(value => !value)
    notify(locked ? 'Vehicle locked' : 'Vehicle unlocked')
  }
  const topUp = async amount => {
    await simulateRequest(null, 400)
    setWallet(value => Math.round((value + amount) * 100) / 100)
    notify(`$${amount} added to your wallet`)
  }

  const value = useMemo(() => ({
    battery, setBattery, charging, toggleCharging, chargeLimit, setChargeLimit,
    units, setUnits, theme, setTheme, wallet, topUp, locked, toggleLock,
    climateOn, setClimateOn, temperature, setTemperature, vehicle, setVehicle, toast, notify
  }), [battery, charging, chargeLimit, units, theme, wallet, locked, climateOn, temperature, vehicle, toast])
  return <VehicleContext.Provider value={value}>{children}</VehicleContext.Provider>
}

export const useVehicle = () => useContext(VehicleContext)
