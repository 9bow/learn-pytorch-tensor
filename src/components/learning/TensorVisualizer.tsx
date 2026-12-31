import { useState } from 'react';
import TensorGrid from './TensorGrid';
import { formatShape } from './formatShape';

interface TensorVisualizerProps {
  data: number | number[] | number[][] | number[][][];
  title?: string;
  highlight?: number[];
}

function getShape(data: unknown): number[] {
  if (!Array.isArray(data)) return [];
  const shape = [data.length];
  if (Array.isArray(data[0])) {
    shape.push(...getShape(data[0]));
  }
  return shape;
}

function flatten2D(data: number | number[] | number[][] | number[][][]): number[][] {
  if (typeof data === 'number') return [[data]];
  if (!Array.isArray(data[0])) {
    return [data as number[]];
  }
  if (!Array.isArray((data as number[][])[0]?.[0])) {
    return data as number[][];
  }
  const result: number[][] = [];
  for (const matrix of data as number[][][]) {
    for (const row of matrix) {
      result.push(row);
    }
    result.push([]);
  }
  return result.filter((_, i) => i < result.length - 1);
}

export default function TensorVisualizer({
  data,
  title,
  highlight = [],
}: TensorVisualizerProps) {
  const [showInfo, setShowInfo] = useState(false);
  const shape = getShape(data);
  const rows = flatten2D(data);
  const ndim = shape.length;

  return (
    <div style={{ margin: '1rem 0' }}>
      {title && (
        <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{title}</div>
      )}
      <TensorGrid data={rows} highlight={highlight} />
      <button
        onClick={() => setShowInfo(!showInfo)}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--sl-color-accent)',
          cursor: 'pointer',
          fontSize: '0.85rem',
          padding: '0.25rem 0',
          marginTop: '0.25rem',
        }}
      >
        {showInfo ? '정보 숨기기' : '텐서 정보 보기'}
      </button>
      {showInfo && (
        <div
          style={{
            fontSize: '0.85rem',
            color: 'var(--sl-color-gray-2)',
            padding: '0.5rem',
            background: 'var(--sl-color-gray-6)',
            borderRadius: '0.25rem',
            marginTop: '0.25rem',
          }}
        >
          <div>Shape: {formatShape(shape)}</div>
          <div>차원: {ndim}D 텐서</div>
          <div>원소 수: {shape.reduce((a, b) => a * b, 1)}</div>
        </div>
      )}
    </div>
  );
}
