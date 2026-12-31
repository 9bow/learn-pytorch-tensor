import { useState, useEffect } from 'react';
import TensorGrid from './TensorGrid';
import { formatShape } from './formatShape';

interface BroadcastVisualizerProps {
  shapeA: number[];
  shapeB: number[];
  title?: string;
}

function makeBroadcastResult(a: number[], b: number[]): number[] | null {
  const result: number[] = [];
  const lenA = a.length;
  const lenB = b.length;
  const maxLen = Math.max(lenA, lenB);
  for (let i = 0; i < maxLen; i++) {
    const da = i < maxLen - lenA ? 1 : a[i - (maxLen - lenA)];
    const db = i < maxLen - lenB ? 1 : b[i - (maxLen - lenB)];
    if (da !== db && da !== 1 && db !== 1) return null;
    result.push(Math.max(da, db));
  }
  return result;
}

function padShape(shape: number[], targetLen: number): number[] {
  const pad = targetLen - shape.length;
  return [...Array(pad).fill(1), ...shape];
}

function makeData(shape: number[]): number[][] {
  if (shape.length === 0) return [[0]];
  const rows = shape.length === 1 ? 1 : shape[shape.length - 2];
  const cols = shape[shape.length - 1];
  let counter = 1;
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => counter++)
  );
}

function expandData(data: number[][], fromShape: number[], toShape: number[]): { data: number[][], broadcast: number[] } {
  const fromRows = fromShape.length === 1 ? 1 : fromShape[fromShape.length - 2];
  const fromCols = fromShape[fromShape.length - 1];
  const toRows = toShape.length === 1 ? 1 : toShape[toShape.length - 2];
  const toCols = toShape[toShape.length - 1];

  const broadcast: number[] = [];
  let flatIdx = 0;
  const expanded = Array.from({ length: toRows }, (_, ri) =>
    Array.from({ length: toCols }, (_, ci) => {
      const srcRow = fromRows === 1 ? 0 : ri;
      const srcCol = fromCols === 1 ? 0 : ci;
      const isBroadcast = (fromRows === 1 && toRows > 1) || (fromCols === 1 && toCols > 1);
      if (isBroadcast && (fromRows === 1 ? ri > 0 : false || fromCols === 1 ? ci > 0 : false)) {
        broadcast.push(flatIdx++);
      } else {
        flatIdx++;
      }
      return data[srcRow]?.[srcCol] ?? 0;
    })
  );

  // Recalculate broadcast indices properly
  const broadcastIndices: number[] = [];
  let idx = 0;
  for (let ri = 0; ri < toRows; ri++) {
    for (let ci = 0; ci < toCols; ci++) {
      const isBroadcastCell = (fromRows === 1 && ri > 0) || (fromCols === 1 && ci > 0);
      if (isBroadcastCell) broadcastIndices.push(idx);
      idx++;
    }
  }

  return { data: expanded, broadcast: broadcastIndices };
}

export default function BroadcastVisualizer({ shapeA, shapeB, title }: BroadcastVisualizerProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setStep(s => Math.min(s + 1, 2));
      if (e.key === 'ArrowLeft') setStep(s => Math.max(s - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const resultShape = makeBroadcastResult(shapeA, shapeB);

  if (!resultShape) {
    return (
      <div className="viz-container">
        {title && <div className="viz-title">{title}</div>}
        <div style={{ color: 'var(--sl-color-red)', padding: '1rem' }}>
          브로드캐스팅 불가: shape {formatShape(shapeA)}와 {formatShape(shapeB)}는 호환되지 않습니다.
        </div>
      </div>
    );
  }

  const maxLen = Math.max(shapeA.length, shapeB.length);
  const paddedA = padShape(shapeA, maxLen);
  const paddedB = padShape(shapeB, maxLen);

  const dataA = makeData(shapeA);
  const dataB = makeData(shapeB);
  const { data: expandedA, broadcast: broadcastA } = expandData(dataA, paddedA, resultShape);
  const { data: expandedB, broadcast: broadcastB } = expandData(dataB, paddedB, resultShape);

  const steps = [
    {
      label: '1단계: 원래 shape',
      desc: '두 텐서의 원래 shape을 확인합니다.',
      gridA: { data: dataA, shape: shapeA, broadcast: [] as number[] },
      gridB: { data: dataB, shape: shapeB, broadcast: [] as number[] },
    },
    {
      label: '2단계: 차원 맞추기',
      desc: '짧은 shape의 왼쪽에 1을 채워 차원 수를 맞춥니다.',
      gridA: { data: dataA, shape: paddedA, broadcast: [] as number[] },
      gridB: { data: dataB, shape: paddedB, broadcast: [] as number[] },
    },
    {
      label: '3단계: 브로드캐스팅',
      desc: '크기 1인 차원을 확장하여 최종 shape으로 맞춥니다.',
      gridA: { data: expandedA, shape: resultShape, broadcast: broadcastA },
      gridB: { data: expandedB, shape: resultShape, broadcast: broadcastB },
    },
  ];

  const current = steps[step];

  return (
    <div className="viz-container">
      {title && <div className="viz-title">{title}</div>}
      <div style={{ marginBottom: '0.75rem', fontSize: '0.9rem', color: 'var(--sl-color-gray-2)' }}>
        <strong>{current.label}</strong> — {current.desc}
      </div>
      <div className="viz-side-by-side">
        <div className="viz-panel">
          <div className="viz-panel-label">텐서 A</div>
          <TensorGrid
            data={current.gridA.data}
            highlight={current.gridA.broadcast}
            highlightClassName="tensor-cell--broadcast"
          />
          <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--sl-color-gray-3)' }}>
            shape: {formatShape(current.gridA.shape)}
          </div>
        </div>
        <div className="viz-panel">
          <div className="viz-panel-label">텐서 B</div>
          <TensorGrid
            data={current.gridB.data}
            highlight={current.gridB.broadcast}
            highlightClassName="tensor-cell--broadcast"
          />
          <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--sl-color-gray-3)' }}>
            shape: {formatShape(current.gridB.shape)}
          </div>
        </div>
      </div>
      {maxLen > 2 && (
        <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--sl-color-gray-3)' }}>
          격자는 마지막 두 축만 보여 줍니다. 앞쪽 배치 축의 변화는 shape에서 확인하세요.
        </div>
      )}
      <div className="viz-step-controls">
        <button
          className="viz-step-btn"
          onClick={() => setStep(s => s - 1)}
          disabled={step === 0}
        >
          이전
        </button>
        <span className="viz-step-indicator">{step + 1} / {steps.length}</span>
        <button
          className="viz-step-btn"
          onClick={() => setStep(s => s + 1)}
          disabled={step === steps.length - 1}
        >
          다음
        </button>
      </div>
    </div>
  );
}
