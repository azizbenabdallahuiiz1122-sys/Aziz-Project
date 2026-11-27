export default function VehicleArt() {
  return <svg className="vehicle-art" viewBox="0 0 760 260" role="img" aria-label="Silver electric sedan illustration">
    <defs>
      <linearGradient id="body" x1="0" x2="0.2" y1="0" y2="1"><stop stopColor="#f3f5f8" /><stop offset=".38" stopColor="#aeb6c1" /><stop offset=".72" stopColor="#68717d" /><stop offset="1" stopColor="#252b33" /></linearGradient>
      <linearGradient id="glass" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#a2c2d7" stopOpacity=".78" /><stop offset=".5" stopColor="#233747" /><stop offset="1" stopColor="#111922" /></linearGradient>
      <linearGradient id="shine" x1="0" x2="1"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".52" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <filter id="shadow" x="-30%" y="-70%" width="160%" height="250%"><feGaussianBlur stdDeviation="13" /></filter>
    </defs>
    <ellipse cx="382" cy="211" rx="291" ry="19" fill="#060709" opacity=".8" filter="url(#shadow)" />
    <path d="M92 166c10-15 33-24 75-31l82-18c34-43 68-70 118-76 55-7 111 2 146 25l76 49 57 12c27 6 40 22 42 46l1 20c0 11-7 18-21 20l-39 4H127l-35-14c-10-5-13-24 0-37z" fill="url(#body)" stroke="#d8dde3" strokeOpacity=".52" strokeWidth="2" />
    <path d="M268 111c31-38 62-59 101-64 44-5 90 2 126 22l56 39-283 3z" fill="url(#glass)" stroke="#d8e2eb" strokeOpacity=".42" strokeWidth="2" />
    <path d="M399 49v62M272 113l278-2" stroke="#d8e1e9" strokeOpacity=".25" strokeWidth="2" />
    <path d="M109 164c33-9 73-16 106-19M562 138c38 3 81 13 113 29" fill="none" stroke="#fff" strokeOpacity=".48" strokeWidth="3" />
    <path d="M94 173c16 4 38 6 56 5M628 176c24-1 45-6 59-12" fill="none" stroke="#edf4ff" strokeWidth="5" strokeLinecap="round" />
    <path d="M96 191c81 4 152 6 239 4 97-2 225-1 346-8" fill="none" stroke="#10151b" strokeWidth="6" />
    <path d="M134 148l39-9M597 137l28 8" stroke="#dce4ec" strokeWidth="2" />
    <circle cx="222" cy="190" r="37" fill="#12171d" stroke="#c3cbd3" strokeWidth="3" /><circle cx="222" cy="190" r="23" fill="#4a535e" stroke="#9ba5b1" strokeWidth="2" /><circle cx="222" cy="190" r="8" fill="#aeb6c1" />
    <circle cx="568" cy="190" r="37" fill="#12171d" stroke="#c3cbd3" strokeWidth="3" /><circle cx="568" cy="190" r="23" fill="#4a535e" stroke="#9ba5b1" strokeWidth="2" /><circle cx="568" cy="190" r="8" fill="#aeb6c1" />
    <path d="M121 171c80-13 186-16 280-13 65 2 111 5 169 13" fill="none" stroke="url(#shine)" strokeWidth="2" />
  </svg>
}
