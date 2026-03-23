interface ConceptCardProps {
  title: string;
  children: React.ReactNode;
}

export default function ConceptCard({ title, children }: ConceptCardProps) {
  return (
    <details className="concept-card">
      <summary>{title}</summary>
      <div style={{ marginTop: '0.5rem' }}>{children}</div>
    </details>
  );
}
