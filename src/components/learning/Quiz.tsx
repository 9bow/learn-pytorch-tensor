import { useState, useEffect } from 'react';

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
          <p style={{ fontWeight: 600 }}>
            {qi + 1}. {q.question}
          </p>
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
                {String.fromCharCode(65 + oi)}. {opt}
              </button>
            );
          })}
          {revealed[q.id] && (
            <div className="quiz-explanation">{q.explanation}</div>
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
