import { useState } from 'react';
import TensorGrid from './TensorGrid';

interface Props {
  type: 'elementwise' | 'matmul';
  a: number[][];
  b: number[][];
  op?: string;
  title?: string;
}

function computeElementwise(a: number[][], b: number[][], op: string): number[][] {
  return a.map((row, i) =>
    row.map((val, j) => {
      const bVal = b[i][j];
      if (op === '+') return val + bVal;
      if (op === '-') return val - bVal;
      if (op === '*') return val * bVal;
      if (op === '/') return val / bVal;
      return val + bVal;
    })
  );
}

function computeMatmul(a: number[][], b: number[][]): number[][] {
  const rows = a.length;
  const cols = b[0].length;
  const inner = b.length;
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) =>
      Array.from({ length: inner }, (_, k) => a[i][k] * b[k][j]).reduce(
        (sum, v) => sum + v,
        0
      )
    )
  );
}

export default function OperationVisualizer({ type, a, b, op, title }: Props) {
  const effectiveOp = op ?? (type === 'matmul' ? '@' : '+');
  const result =
    type === 'matmul' ? computeMatmul(a, b) : computeElementwise(a, b, effectiveOp);

  const [hoveredResult, setHoveredResult] = useState<number | null>(null);

  const colsA = a[0]?.length ?? 0;
  const colsB = b[0]?.length ?? 0;
  const colsResult = result[0]?.length ?? 0;

  // Derive highlights from hovered result cell
  let highlightA: number[] = [];
  let highlightB: number[] = [];
  let highlightResult: number[] = [];

  if (hoveredResult !== null) {
    if (type === 'elementwise') {
      // Same [i][j] in A and B
      highlightA = [hoveredResult];
      highlightB = [hoveredResult];
      highlightResult = [hoveredResult];
    } else {
      // matmul: result[i][j] -> row i in A, col j in B
      const i = Math.floor(hoveredResult / colsResult);
      const j = hoveredResult % colsResult;
      // Row i in A: all cells where flat = i * colsA + k, k in [0, colsA)
      highlightA = Array.from({ length: colsA }, (_, k) => i * colsA + k);
      // Col j in B: all cells where flat = k * colsB + j, k in [0, b.length)
      highlightB = Array.from({ length: b.length }, (_, k) => k * colsB + j);
      highlightResult = [hoveredResult];
    }
  }

  const defaultTitle =
    type === 'matmul' ? '행렬 곱셈 (matmul) 시각화' : '원소별 연산 시각화';

  return (
    <div className="viz-container">
      {(title ?? defaultTitle) && (
        <div className="viz-title">{title ?? defaultTitle}</div>
      )}
      <div className="viz-side-by-side">
        <div className="viz-panel">
          <div className="viz-panel-label">A</div>
          <TensorGrid
            data={a}
            highlight={highlightA}
            highlightClassName={
              type === 'matmul' ? 'tensor-cell--row-highlight' : 'tensor-cell--highlight'
            }
          />
        </div>

        <div className="viz-panel">
          <div className="viz-panel-label">&nbsp;</div>
          <div className="viz-operator">{effectiveOp}</div>
        </div>

        <div className="viz-panel">
          <div className="viz-panel-label">B</div>
          <TensorGrid
            data={b}
            highlight={highlightB}
            highlightClassName={
              type === 'matmul' ? 'tensor-cell--col-highlight' : 'tensor-cell--highlight'
            }
          />
        </div>

        <div className="viz-panel">
          <div className="viz-panel-label">&nbsp;</div>
          <div className="viz-operator">=</div>
        </div>

        <div className="viz-panel">
          <div className="viz-panel-label">결과</div>
          <TensorGrid
            data={result}
            highlight={highlightResult}
            highlightClassName="tensor-cell--result-highlight"
            onCellHover={(flatIndex) => setHoveredResult(flatIndex)}
          />
        </div>
      </div>
    </div>
  );
}
