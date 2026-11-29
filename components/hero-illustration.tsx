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
