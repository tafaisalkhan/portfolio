const nodes = [
  { id: 'client', x: 60, y: 200, label: 'Clients' },
  { id: 'gateway', x: 180, y: 200, label: 'Gateway' },
  { id: 'svc-a', x: 310, y: 90, label: 'Billing' },
  { id: 'svc-b', x: 310, y: 200, label: 'Orchestrator' },
  { id: 'svc-c', x: 310, y: 310, label: 'Users' },
  { id: 'cloud-a', x: 440, y: 120, label: 'Cloud A' },
  { id: 'cloud-b', x: 440, y: 280, label: 'Cloud B' },
] as const

const links: [string, string][] = [
  ['client', 'gateway'],
  ['gateway', 'svc-a'],
  ['gateway', 'svc-b'],
  ['gateway', 'svc-c'],
  ['svc-b', 'cloud-a'],
  ['svc-b', 'cloud-b'],
]

const byId = Object.fromEntries(nodes.map((node) => [node.id, node]))

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 500 400"
      className="h-auto w-full"
      role="img"
      aria-label="Illustration of client applications connecting through an API gateway to services and cloud providers"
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
          <circle cx={node.x} cy={node.y} r={3.5} fill={node.id.startsWith('cloud') ? '#22D3EE' : '#2563EB'} />
          <text
            x={node.x}
            y={node.y + 38}
            textAnchor="middle"
            className="fill-muted-foreground font-mono"
            fontSize={10}
            letterSpacing={1}
          >
            {node.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  )
}
