import { useState } from 'react';
import TensorGrid from './TensorGrid';

interface ReshapeVisualizerProps {
  data: number[];
  fromShape: number[];
  toShape: number[];
  title?: string;
}

function reshapeTo2D(flatData: number[], shape: number[]): number[][] {
  if (shape.length === 1) return [flatData];
  if (shape.length === 2) {
    const [rows, cols] = shape;
    return Array.from({ length: rows }, (_, i) => flatData.slice(i * cols, i * cols + cols));
  }
  // 3D+: flatten all but last dim into rows
  const cols = shape[shape.length - 1];
  const rows = flatData.length / cols;
  return Array.from({ length: rows }, (_, i) => flatData.slice(i * cols, i * cols + cols));
}

export default function ReshapeVisualizer({
  data,
  fromShape,
  toShape,
  title,
}: ReshapeVisualizerProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const fromGrid = reshapeTo2D(data, fromShape);
  const toGrid = reshapeTo2D(data, toShape);
  const highlight = hoveredIndex !== null ? [hoveredIndex] : [];

  return (
    <div className="viz-container">
      {title && <h3 className="viz-title">{title}</h3>}

      <div className="viz-side-by-side">
        <div className="viz-panel">
          <div className="viz-panel-label">변환 전</div>
          <TensorGrid
            data={fromGrid}
            highlight={highlight}
            onCellHover={setHoveredIndex}
          />
          <div style={{ marginTop: '0.5rem', fontSize: '0.85em', color: 'var(--sl-color-gray-3)' }}>
            형태: [{fromShape.join(', ')}]
          </div>
        </div>

        <div className="viz-panel">
          <div className="viz-panel-label">변환 후</div>
          <TensorGrid
            data={toGrid}
            highlight={highlight}
            onCellHover={setHoveredIndex}
          />
          <div style={{ marginTop: '0.5rem', fontSize: '0.85em', color: 'var(--sl-color-gray-3)' }}>
            형태: [{toShape.join(', ')}]
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <div className="viz-panel-label">메모리 순서 (1D 평탄화)</div>
        <div className="memory-strip">
          {data.map((val, i) => (
            <div
              key={i}
              className={`memory-strip-cell${hoveredIndex === i ? ' tensor-cell--highlight' : ''}`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {typeof val === 'number' && !Number.isInteger(val) ? val.toFixed(2) : val}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
