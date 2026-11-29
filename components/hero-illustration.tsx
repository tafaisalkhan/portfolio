const nodes = [
  { id: 'client', x: 35, y: 200, label: 'Clients' },
  { id: 'gateway', x: 115, y: 200, label: 'Gateway' },
  { id: 'bff', x: 195, y: 200, label: 'BFF' },
  { id: 'user', x: 310, y: 35, label: 'Users' },
  { id: 'billing', x: 310, y: 115, label: 'Billing' },
  { id: 'contract', x: 310, y: 195, label: 'Contract' },
  { id: 'orchestrator', x: 310, y: 275, label: 'Orchestrator' },
  { id: 'payment', x: 310, y: 355, label: 'Payment' },
  { id: 'cloud', x: 450, y: 275, label: 'Clouds' },
  { id: 'providers', x: 450, y: 355, label: 'Providers' },
] as const

const links: [string, string][] = [
  ['client', 'gateway'],
  ['gateway', 'bff'],
  ['bff', 'user'],
  ['bff', 'billing'],
  ['bff', 'contract'],
  ['bff', 'orchestrator'],
  ['bff', 'payment'],
  ['orchestrator', 'cloud'],
  ['payment', 'providers'],
]

const byId = Object.fromEntries(nodes.map((node) => [node.id, node]))

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 500 415"
      className="h-auto w-full"
      role="img"
      aria-label="Illustrative topology: clients connect through the API gateway and BFF to five internal services. Only the orchestrator connects to cloud providers and only the payment service connects to payment providers."
    >
      <defs>
        <linearGradient id="hero-link" x1="0" x2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      {links.map(([from, to]) => {
        const a = byId[from]
        const b = byId[to]
        const midX = (a.x + b.x) / 2
        const d = `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`
        return (
          <g key={`${from}-${to}`}>
            <path d={d} fill="none" stroke="var(--border)" strokeWidth={1.5} />
            <path
              d={d}
              fill="none"
              stroke="url(#hero-link)"
              strokeWidth={1.5}
              strokeDasharray="4 8"
              strokeLinecap="round"
              className="animate-dash-flow"
              opacity={0.8}
            />
          </g>
        )
      })}

      {nodes.map((node, index) => (
        <g key={node.id}>
          <circle
            cx={node.x}
            cy={node.y}
            r={22}
            fill="none"
            stroke="#22D3EE"
            strokeOpacity={0.4}
            className="animate-node-pulse"
            style={{ animationDelay: `${index * 0.4}s` }}
          />
          <rect
            x={node.x - 14}
            y={node.y - 14}
            width={28}
            height={28}
            rx={7}
            fill="var(--card)"
            stroke={node.id === 'gateway' ? '#2563EB' : 'var(--border)'}
            strokeWidth={1.5}
          />
          <circle cx={node.x} cy={node.y} r={3.5} fill={(node.id === 'cloud' || node.id === 'providers') ? '#22D3EE' : '#2563EB'} />
          <text
            x={node.x}
            y={node.y + 38}
            textAnchor="middle"
            className="fill-muted-foreground font-mono"
            fontSize={10}
            letterSpacing={0.5}
          >
            {node.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  )
}
