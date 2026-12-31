import { useState } from 'react';

interface AutogradNode {
  id: string;
  label: string;
  x: number;
  y: number;
  value?: string;
  grad?: string;
}

interface AutogradVisualizerProps {
  nodes: AutogradNode[];
  edges: { from: string; to: string }[];
  title?: string;
  width?: number;
  height?: number;
}

const NODE_W = 100;
const NODE_H = 40;

export default function AutogradVisualizer({
  nodes,
  edges,
  title,
  width = 300,
  height = 360,
}: AutogradVisualizerProps) {
  const [isBackward, setIsBackward] = useState(false);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const edgeColor = isBackward ? '#22c55e' : 'var(--sl-color-accent)';

  function getEdgePoints(from: AutogradNode, to: AutogradNode, reversed: boolean) {
    const fromX = from.x + NODE_W / 2;
    const toX = to.x + NODE_W / 2;
    // Connect facing edges so that the arrowhead is not hidden behind a node.
    return reversed
      ? { x1: toX, y1: to.y, x2: fromX, y2: from.y + NODE_H }
      : { x1: fromX, y1: from.y + NODE_H, x2: toX, y2: to.y };
  }

  return (
    <div className="viz-container" style={{ margin: '1rem 0' }}>
      {title && (
        <div className="viz-title" style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
          {title}
        </div>
      )}
      <div className="autograd-container">
        <svg
          width={width}
          height={height}
          aria-label={isBackward ? '역전파 계산 그래프' : '순전파 계산 그래프'}
          style={{ display: 'block' }}
        >
          <defs>
            {(['arrow-fwd', 'arrow-bwd'] as const).map((id) => (
              <marker key={id} id={id} markerWidth="8" markerHeight="8" refX="8" refY="3" orient="auto">
                <path d="M0,0 L0,6 L8,3 z" fill={id === 'arrow-bwd' ? '#22c55e' : 'var(--sl-color-accent)'} />
              </marker>
            ))}
          </defs>

          {edges.map((e, i) => {
            const from = nodeMap.get(e.from);
            const to = nodeMap.get(e.to);
            if (!from || !to) return null;
            const { x1, y1, x2, y2 } = getEdgePoints(from, to, isBackward);
            const markerId = isBackward ? 'arrow-bwd' : 'arrow-fwd';
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={edgeColor}
                strokeWidth={1.5}
                markerEnd={`url(#${markerId})`}
              />
            );
          })}

          {nodes.map((node) => {
            const sub = isBackward
              ? node.grad !== undefined ? `grad: ${node.grad}` : ''
              : node.value !== undefined ? `값: ${node.value}` : '';
            return (
              <g key={node.id}>
                <rect
                  x={node.x}
                  y={node.y}
                  width={NODE_W}
                  height={NODE_H}
                  rx={6}
                  fill="#1e293b"
                  stroke="#64748b"
                  strokeWidth={1}
                />
                <text
                  x={node.x + NODE_W / 2}
                  y={node.y + (sub ? 14 : 22)}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize={13}
                  fontWeight={600}
                >
                  {node.label}
                </text>
                {sub && (
                  <text
                    x={node.x + NODE_W / 2}
                    y={node.y + 30}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize={11}
                  >
                    {sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <button
        className="autograd-toggle viz-step-btn"
        onClick={() => setIsBackward((v) => !v)}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--sl-color-accent)',
          cursor: 'pointer',
          fontSize: '0.85rem',
          padding: '0.25rem 0',
          marginTop: '0.5rem',
        }}
      >
        {isBackward ? '순전파 보기' : '역전파 보기'}
      </button>
    </div>
  );
}
