import { useState, useEffect, type ReactNode } from 'react';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface QuizProps {
  section: string;
}

function renderText(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const codeBlockRegex = /```(\w*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = codeBlockRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(...renderInline(text.slice(lastIndex, match.index), parts.length));
    }
    parts.push(
      <pre
        key={`code-${parts.length}`}
        style={{
          background: 'var(--sl-color-gray-6)',
          padding: '0.75rem 1rem',
          borderRadius: '0.375rem',
          overflow: 'auto',
          fontSize: '0.85rem',
          margin: '0.5rem 0',
        }}
      >
        <code>{match[2]}</code>
      </pre>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(...renderInline(text.slice(lastIndex), parts.length));
  }

  return parts;
}

function renderInline(text: string, keyOffset: number): ReactNode[] {
  const parts: ReactNode[] = [];
  const inlineCodeRegex = /`([^`]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = inlineCodeRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plain = text.slice(lastIndex, match.index);
      parts.push(
        <span key={`t-${keyOffset}-${parts.length}`}>
          {plain.split('\n').flatMap((line, i, arr) =>
            i < arr.length - 1 ? [line, <br key={`br-${keyOffset}-${parts.length}-${i}`} />] : [line]
          )}
        </span>
      );
    }
    parts.push(
      <code
        key={`ic-${keyOffset}-${parts.length}`}
        style={{
          background: 'var(--sl-color-gray-6)',
          padding: '0.1rem 0.3rem',
          borderRadius: '0.2rem',
          fontSize: '0.85em',
        }}
      >
        {match[1]}
      </code>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    const remaining = text.slice(lastIndex);
    parts.push(
      <span key={`t-${keyOffset}-${parts.length}`}>
        {remaining.split('\n').flatMap((line, i, arr) =>
          i < arr.length - 1 ? [line, <br key={`br-${keyOffset}-${parts.length}-${i}`} />] : [line]
        )}
      </span>
    );
  }

  return parts;
}

export default function Quiz({ section }: QuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    fetch(`${base}/data/quiz/${section}.json`)
      .then((res) => res.json())
      .then((data: QuizQuestion[]) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [section]);

  if (loading) return <div className="quiz-container">퀴즈를 불러오는 중...</div>;
  if (questions.length === 0) return null;

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (revealed[questionId]) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setRevealed((prev) => ({ ...prev, [questionId]: true }));
  };

  const answeredCount = Object.keys(revealed).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.answer
  ).length;

  return (
    <div className="quiz-container">
      <h3 style={{ marginTop: 0 }}>섹션 퀴즈</h3>
      {questions.map((q, qi) => (
        <div key={q.id} style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontWeight: 600 }}>
            {qi + 1}. {renderText(q.question)}
          </div>
          {q.options.map((opt, oi) => {
            let className = 'quiz-option';
            if (revealed[q.id]) {
              if (oi === q.answer) className += ' quiz-option--correct';
              else if (oi === answers[q.id]) className += ' quiz-option--wrong';
            }
            return (
              <button
                key={oi}
                className={className}
                onClick={() => handleSelect(q.id, oi)}
                disabled={!!revealed[q.id]}
              >
                {String.fromCharCode(65 + oi)}. {renderText(opt)}
              </button>
            );
          })}
          {revealed[q.id] && (
            <div className="quiz-explanation">{renderText(q.explanation)}</div>
          )}
        </div>
      ))}
      {answeredCount === questions.length && (
        <div className="quiz-score">
          {correctCount} / {questions.length} 정답 (
          {Math.round((correctCount / questions.length) * 100)}%)
        </div>
      )}
    </div>
  );
}
