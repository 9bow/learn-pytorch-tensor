interface Reference {
  title: string;
  url: string;
  accessed?: string;
}

interface ReferencesProps {
  items: Reference[];
}

export default function References({ items }: ReferencesProps) {
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--sl-color-gray-5)' }}>
      <h4 style={{ marginTop: 0 }}>참고 자료</h4>
      <ul style={{ fontSize: '0.9rem' }}>
        {items.map((ref, i) => (
          <li key={i}>
            <a href={ref.url} target="_blank" rel="noopener noreferrer">
              {ref.title}
            </a>
            {ref.accessed && (
              <span style={{ color: 'var(--sl-color-gray-3)', marginLeft: '0.5rem' }}>
                (접근: {ref.accessed})
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
