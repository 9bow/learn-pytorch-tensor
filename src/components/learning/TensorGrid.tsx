interface TensorGridProps {
  data: number[][];
  highlight?: number[];
  highlightClassName?: string;
  onCellHover?: (flatIndex: number | null) => void;
  onCellClick?: (flatIndex: number) => void;
}

export default function TensorGrid({
  data,
  highlight = [],
  highlightClassName = 'tensor-cell--highlight',
  onCellHover,
  onCellClick,
}: TensorGridProps) {
  let flatIndex = 0;

  return (
    <div
      className="tensor-grid"
      style={{ gridTemplateColumns: `repeat(${data[0]?.length || 1}, 1fr)` }}
      onMouseLeave={() => onCellHover?.(null)}
    >
      {data.map((row, ri) =>
        // An empty row separates the matrices of a 3D tensor.
        row.length === 0 ? (
          <div key={`gap-${ri}`} style={{ gridColumn: '1 / -1', height: '0.75rem' }} />
        ) : row.map((val, ci) => {
          const idx = flatIndex++;
          const isHighlighted = highlight.includes(idx);
          return (
            <div
              key={`${ri}-${ci}`}
              className={`tensor-cell${isHighlighted ? ` ${highlightClassName}` : ''}`}
              onMouseEnter={() => onCellHover?.(idx)}
              onClick={() => onCellClick?.(idx)}
            >
              {typeof val === 'number' && !Number.isInteger(val)
                ? val.toFixed(2)
                : val}
            </div>
          );
        })
      )}
    </div>
  );
}
