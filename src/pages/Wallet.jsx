import { useMemo, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, Check, ChevronRight, CreditCard, Plus, ReceiptText, Wallet as WalletIcon } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { monthlySpend, transactions } from '../data/mockData'
import { Button, Card, Modal, PageHeader, Pill, SectionHeading } from '../components/UI'
import { useVehicle } from '../store/VehicleContext'

export default function Wallet() {
  const { wallet, topUp, notify } = useVehicle()
  const [filter, setFilter] = useState('All')
  const [modal, setModal] = useState('')
  const [amount, setAmount] = useState('50')
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [cardError, setCardError] = useState('')
  const [cards, setCards] = useState([{ brand: 'VISA', last4: '4829', expiry: '08/27', primary: true }])
  const visible = useMemo(() => transactions.filter(item => filter === 'All' || item.kind === filter), [filter])
  const addFunds = async event => {
    event.preventDefault()
    const value = Number(amount)
    if (!Number.isFinite(value) || value < 5 || value > 500) {
      notify('Choose an amount between $5 and $500')
      return
    }
    await topUp(value)
    setModal('')
  }
  const saveCard = event => {
    event.preventDefault()
    if (cardNumber.replace(/\s/g, '').length < 12 || !cardName.trim() || !/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(expiry) || !/^\d{3,4}$/.test(cvc)) {
      setCardError('Check the cardholder name, number, expiry (MM / YY), and security code.')
      return
    }
    setCards(current => [...current, { brand: 'VISA', last4: cardNumber.slice(-4), expiry, primary: false }])
    notify(`Card ending ${cardNumber.slice(-4)} added`)
    setModal('')
    setCardName('')
    setCardNumber('')
    setExpiry('')
    setCvc('')
    setCardError('')
  }
  return <div>
    <PageHeader eyebrow="PAYMENTS" title="Wallet & payments" description="A clear view of your charging spend." action={<button className="text-link" onClick={() => setModal('card')}><Plus size={15} /> Add payment method</button>} />
    <div className="wallet-top-grid">
      <Card className="wallet-card"><div className="wallet-card-head"><span className="wallet-icon"><WalletIcon size={19} /></span><span className="eyebrow">VOLTX WALLET</span><span className="wallet-dots">••••</span></div><div className="wallet-balance"><span>$</span>{wallet.toFixed(2)}</div><div className="wallet-card-footer"><span>Available balance</span><Button variant="light" onClick={() => setModal('topup')}><Plus size={15} /> Add funds</Button></div></Card>
      <Card className="spend-card"><div className="spend-head"><div><div className="eyebrow">CHARGING SPEND</div><div className="spend-total">$82.42 <span>this month</span></div></div><span className="spend-change"><ArrowDownLeft size={14} />12%</span></div><div className="spend-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={monthlySpend} margin={{ top: 5, right: 3, left: -25, bottom: 0 }}><CartesianGrid stroke="#27272c" vertical={false} /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#85858f', fontSize: 10 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#85858f', fontSize: 10 }} /><Tooltip cursor={{ fill: 'rgba(255,255,255,.03)' }} contentStyle={{ background: '#1b1b20', border: '1px solid #34343b', borderRadius: 10, fontSize: 12 }} formatter={value => [`$${value}`, 'Spend']} /><Bar dataKey="spend" fill="#7582f9" radius={[4, 4, 0, 0]} maxBarSize={24} /></BarChart></ResponsiveContainer></div></Card>
    </div>
    <div className="wallet-lower-grid">
      <Card className="transactions-card"><SectionHeading title="Transactions" action={<div className="filter-row compact-filters">{['All', 'Charging', 'Top-ups'].map(item => <Pill key={item} active={filter === item} onClick={() => setFilter(item)}>{item}</Pill>)}</div>} /><div className="transaction-list">{visible.map(item => <button className="transaction-row" key={item.id} onClick={() => setModal(item.kind === 'Charging' ? item.id : '')}><span className={`transaction-kind-icon ${item.kind === 'Charging' ? 'tx-charge' : 'tx-topup'}`}>{item.kind === 'Charging' ? <ArrowUpRight size={17} /> : <ArrowDownLeft size={17} />}</span><span className="transaction-description"><b>{item.title}</b><small>{item.date} · {item.energy}</small></span><strong className={item.amount > 0 ? 'amount-positive' : ''}>{item.amount > 0 ? '+' : '−'}${Math.abs(item.amount).toFixed(2)}</strong><ChevronRight size={15} className="tx-chevron" /></button>)}</div></Card>
      <div className="payment-side">
        <Card className="payment-methods"><SectionHeading title="Payment methods" action={<button className="icon-button" aria-label="Add payment method" onClick={() => setModal('card')}><Plus size={17} /></button>} />{cards.map(card => <div className="payment-method" key={card.last4}><span className="card-brand">{card.brand}</span><div><b>Visa ending in {card.last4}</b><small>Expires {card.expiry}{card.primary ? ' · Default' : ''}</small></div>{card.primary && <span className="default-check"><Check size={13} /></span>}</div>)}<button className="add-payment" onClick={() => setModal('card')}><Plus size={15} /> Add another method</button></Card>
        <Card className="wallet-help"><ReceiptText size={18} /><div><b>Receipts, all in one place</b><p>Every charge comes with a detailed receipt, ready whenever you need it.</p><button className="text-link" onClick={() => notify('Receipts are up to date')}>View receipts <ChevronRight size={14} /></button></div></Card>
      </div>
    </div>
    <Modal open={modal === 'topup'} onClose={() => setModal('')} title="Add funds to your wallet"><p className="modal-copy">Choose an amount to add to your voltx wallet.</p><div className="amount-options">{['25', '50', '100'].map(value => <button type="button" key={value} className={amount === value ? 'amount-selected' : ''} onClick={() => setAmount(value)}>${value}</button>)}</div><form onSubmit={addFunds}><label className="form-label">Amount<input type="number" min="5" max="500" required value={amount} onChange={event => setAmount(event.target.value)} /></label><div className="modal-card-choice"><CreditCard size={16} /> Visa ending in 4829 <span>Default</span></div><Button variant="primary" className="modal-submit" type="submit">Add ${Number(amount || 0).toFixed(2)}</Button></form></Modal>
    <Modal open={modal === 'card'} onClose={() => { setModal(''); setCardError('') }} title="Add payment method"><p className="modal-copy">Your payment information is stored securely.</p><form onSubmit={saveCard}><label className="form-label">Name on card<input required placeholder="Alex Morgan" value={cardName} onChange={event => setCardName(event.target.value)} /></label><label className="form-label">Card number<input required inputMode="numeric" placeholder="0000 0000 0000 0000" value={cardNumber} onChange={event => { setCardError(''); setCardNumber(event.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()) }} /></label>{cardError && <p className="form-error" role="alert">{cardError}</p>}<div className="modal-form-row"><label className="form-label">Expiry<input required placeholder="MM / YY" value={expiry} onChange={event => { setCardError(''); setExpiry(event.target.value.replace(/[^0-9/]/g, '').slice(0, 5)) }} /></label><label className="form-label">CVC<input required inputMode="numeric" placeholder="•••" value={cvc} onChange={event => { setCardError(''); setCvc(event.target.value.replace(/\D/g, '').slice(0, 4)) }} /></label></div><Button variant="primary" className="modal-submit" type="submit">Save payment method</Button></form></Modal>
    {transactions.filter(item => item.id === modal).map(item => <Modal key={item.id} open onClose={() => setModal('')} title="Charging receipt"><p className="modal-copy">{item.title} · {item.date}</p><div className="receipt-details"><span>Energy delivered</span><b>{item.energy}</b><span>Amount paid</span><b>${Math.abs(item.amount).toFixed(2)}</b><span>Payment method</span><b>voltx Wallet</b><span>Receipt ID</span><b>{item.id}</b></div><Button variant="secondary" className="modal-submit" onClick={() => setModal('')}>Done</Button></Modal>)}
  </div>
}
