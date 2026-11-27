export const stations = [
  { name: 'Northstar Supercharge', address: '1400 Market Street', distance: '1.2 km', free: '4 / 8 free', power: '250 kW', price: '$0.34', type: 'DC fast', color: 'blue' },
  { name: 'ChargePoint · Marina', address: 'Pier 39 Parking', distance: '2.8 km', free: '3 / 6 free', power: '150 kW', price: '$0.29', type: 'DC fast', color: 'green' },
  { name: 'Volta at Ferry Building', address: '1 Ferry Building', distance: '3.4 km', free: '2 / 4 free', power: '11 kW', price: '$0.18', type: 'AC', color: 'purple' },
  { name: 'Electrify America', address: '250 King Street', distance: '4.1 km', free: '1 / 6 free', power: '350 kW', price: '$0.41', type: 'DC fast', color: 'orange' },
  { name: 'EVgo · Civic Center', address: '355 McAllister St', distance: '5.6 km', free: '5 / 10 free', power: '100 kW', price: '$0.31', type: 'DC fast', color: 'pink' },
  { name: 'ChargePoint · Hayes', address: 'Octavia & Fell', distance: '6.3 km', free: '0 / 4 free', power: '7 kW', price: '$0.22', type: 'AC', color: 'teal' }
]

export const transactions = [
  { id: 'TX-4208', title: 'Northstar Supercharge', kind: 'Charging', date: 'Today, 9:42 AM', amount: -18.42, energy: '54.2 kWh' },
  { id: 'TX-4196', title: 'Wallet top-up', kind: 'Top-ups', date: 'May 18, 2025', amount: 50, energy: 'Visa ···· 4829' },
  { id: 'TX-4172', title: 'ChargePoint · Marina', kind: 'Charging', date: 'May 16, 2025', amount: -12.85, energy: '42.8 kWh' },
  { id: 'TX-4158', title: 'Wallet top-up', kind: 'Top-ups', date: 'May 12, 2025', amount: 25, energy: 'Visa ···· 4829' },
  { id: 'TX-4134', title: 'Volta at Ferry Building', kind: 'Charging', date: 'May 10, 2025', amount: -8.16, energy: '45.3 kWh' },
  { id: 'TX-4102', title: 'Wallet top-up', kind: 'Top-ups', date: 'May 05, 2025', amount: 50, energy: 'Visa ···· 4829' },
  { id: 'TX-4088', title: 'Electrify America', kind: 'Charging', date: 'May 02, 2025', amount: -24.30, energy: '59.3 kWh' },
  { id: 'TX-4051', title: 'Northstar Supercharge', kind: 'Charging', date: 'Apr 28, 2025', amount: -16.70, energy: '49.1 kWh' },
  { id: 'TX-4023', title: 'Wallet top-up', kind: 'Top-ups', date: 'Apr 22, 2025', amount: 25, energy: 'Visa ···· 4829' },
  { id: 'TX-3990', title: 'EVgo · Civic Center', kind: 'Charging', date: 'Apr 18, 2025', amount: -11.24, energy: '36.3 kWh' },
  { id: 'TX-3952', title: 'ChargePoint · Hayes', kind: 'Charging', date: 'Apr 12, 2025', amount: -6.75, energy: '30.7 kWh' }
]

export const monthlySpend = [
  { month: 'Dec', spend: 62 }, { month: 'Jan', spend: 84 }, { month: 'Feb', spend: 57 },
  { month: 'Mar', spend: 103 }, { month: 'Apr', spend: 91 }, { month: 'May', spend: 76 }
]

export const trips = [
  { date: 'May 21', route: 'Home → Design District', distance: '18.4 km', efficiency: '142 Wh/km' },
  { date: 'May 20', route: 'Design District → Home', distance: '17.9 km', efficiency: '138 Wh/km' },
  { date: 'May 19', route: 'Home → Sausalito', distance: '24.6 km', efficiency: '156 Wh/km' },
  { date: 'May 18', route: 'Home → Airport', distance: '31.2 km', efficiency: '149 Wh/km' }
]
