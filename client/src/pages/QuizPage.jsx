import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/quiz.css';

// ── Quiz Lobby (list of available quizzes) ────────────────────────────────────
export const QuizLobby = () => {
  const { apiClient } = useAuth();
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    apiClient.get('/students/my-quizzes')
      .then(r => setQuizzes(r.data.quizzes || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [apiClient]);

  const diffColor = { Easy: '#10B981', Medium: '#F59E0B', Hard: '#EF4444' };

  const filtered = filter
    ? quizzes.filter(q => q.subject === filter)
    : quizzes;

  const subjects = [...new Set(quizzes.map(q => q.subject))];

  if (loading) return <div className="quiz-loading"><div className="spinner" /><p>Loading quizzes…</p></div>;

  return (
    <div className="quiz-lobby">
      <div className="quiz-lobby-header">
        <h2>📝 Your Quizzes</h2>
        <p>Take quizzes for your subjects to determine your level and get better mentor matches.</p>
      </div>

      {/* Subject filter */}
      <div className="quiz-filters">
        <button className={`filter-chip ${!filter ? 'active' : ''}`} onClick={() => setFilter('')}>All</button>
        {subjects.map(s => (
          <button key={s} className={`filter-chip ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="quiz-empty">
          <p>🎉 You've completed all available quizzes for your subjects!</p>
        </div>
      ) : (
        <div className="quiz-cards">
          {filtered.map(quiz => (
            <div key={quiz._id} className={`quiz-card ${quiz.isTaken ? 'taken' : ''}`}>
              <div className="quiz-card-top">
                <span className="quiz-subject">{quiz.subject}</span>
                <span className="quiz-difficulty" style={{ color: diffColor[quiz.difficultyLevel] }}>
                  {quiz.difficultyLevel}
                </span>
              </div>
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <div className="quiz-meta">
                <span>⏱ {quiz.duration} min</span>
                <span>❓ {quiz.questions?.length || '—'} questions</span>
              </div>
              {quiz.isTaken ? (
                <div className="quiz-taken-badge">✅ Completed</div>
              ) : (
                <button className="btn btn-primary quiz-start-btn" onClick={() => navigate(`/quiz/${quiz._id}`)}>
                  Start Quiz →
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ── Quiz Taker ────────────────────────────────────────────────────────────────
const QuizPage = () => {
  const { quizId } = useParams();
  const { apiClient } = useAuth();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [phase, setPhase] = useState('taking'); // taking | submitting | result
  const [result, setResult] = useState(null);
  const startTime = useRef(Date.now());

  useEffect(() => {
    apiClient.get(`/quizzes/${quizId}`)
      .then(r => {
        setQuiz(r.data.quiz);
        setTimeLeft(r.data.quiz.duration * 60);
        startTime.current = Date.now();
      })
      .catch(() => navigate('/dashboard/student'))
      .finally(() => setLoading(false));
  }, [quizId, apiClient, navigate]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'taking' || timeLeft <= 0) return;
    const id = setInterval(() => setTimeLeft(t => {
      if (t <= 1) { clearInterval(id); handleSubmit(); return 0; }
      return t - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [phase, timeLeft]);

  const handleAnswer = (qIndex, optIndex) => {
    setAnswers(prev => ({ ...prev, [qIndex]: optIndex }));
  };

  const handleSubmit = useCallback(async () => {
    if (phase !== 'taking') return;
    setPhase('submitting');

    const answersArr = quiz.questions.map((_, i) => ({
      selectedAnswer: answers[i] ?? -1,
    }));
    const timeSpent = Math.round((Date.now() - startTime.current) / 1000);

    try {
      const r = await apiClient.post(`/quizzes/${quizId}/submit`, { answers: answersArr, timeSpent });
      setResult(r.data.result);
      setPhase('result');
      // Trigger re-matching in background
      apiClient.post('/students/trigger-matching').catch(() => {});
    } catch {
      setPhase('taking');
    }
  }, [phase, quiz, answers, quizId, apiClient]);

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (loading) return <div className="quiz-loading"><div className="spinner" /><p>Loading quiz…</p></div>;
  if (!quiz) return null;

  // ── Result screen ───────────────────────────────────────────────────────
  if (phase === 'result' && result) {
    const pct = result.percentage;
    const color = pct >= 80 ? '#10B981' : pct >= 55 ? '#F59E0B' : '#EF4444';
    return (
      <div className="quiz-result-screen">
        <div className="quiz-result-card">
          <div className="result-circle" style={{ borderColor: color }}>
            <span style={{ color }}>{pct}%</span>
          </div>
          <h2>{result.isPassed ? '🎉 Quiz Passed!' : '📚 Keep Practicing!'}</h2>
          <p className="result-subtitle">
            You scored <strong>{result.score}/{result.totalQuestions}</strong> on <em>{quiz.title}</em>
          </p>

          <div className="result-level-badge">
            Your current level: <strong>{result.newLevel}</strong>
          </div>

          {result.weakAreas?.length > 0 && (
            <div className="weak-areas">
              <h4>📌 Topics to Review</h4>
              <ul>
                {result.weakAreas.slice(0, 3).map((a, i) => <li key={i}>{a}…</li>)}
              </ul>
            </div>
          )}

          <div className="result-actions">
            <button className="btn btn-outline" onClick={() => navigate('/dashboard/student')}>
              Go to Dashboard
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/quiz')}>
              More Quizzes →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Quiz taking screen ──────────────────────────────────────────────────
  const q = quiz.questions[currentQ];
  const totalQ = quiz.questions.length;
  const answered = Object.keys(answers).length;

  return (
    <div className="quiz-take-screen">
      {/* Header bar */}
      <div className="quiz-header-bar">
        <div className="quiz-title-small">{quiz.subject} — {quiz.title}</div>
        <div className={`quiz-timer ${timeLeft < 60 ? 'danger' : timeLeft < 180 ? 'warning' : ''}`}>
          ⏱ {formatTime(timeLeft)}
        </div>
        <div className="quiz-progress-info">{answered}/{totalQ} answered</div>
      </div>

      {/* Progress bar */}
      <div className="quiz-progress-bar">
        <div className="quiz-progress-fill" style={{ width: `${((currentQ + 1) / totalQ) * 100}%` }} />
      </div>

      {/* Question */}
      <div className="quiz-question-card">
        <div className="q-number">Question {currentQ + 1} of {totalQ}</div>
        <h3 className="q-text">{q.question}</h3>

        <div className="q-options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`q-option ${answers[currentQ] === i ? 'selected' : ''}`}
              onClick={() => handleAnswer(currentQ, i)}
            >
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="quiz-nav">
        <button className="btn btn-outline" disabled={currentQ === 0} onClick={() => setCurrentQ(c => c - 1)}>
          ← Prev
        </button>

        {/* Question dots */}
        <div className="q-dots">
          {quiz.questions.map((_, i) => (
            <button
              key={i}
              className={`q-dot ${i === currentQ ? 'current' : ''} ${answers[i] !== undefined ? 'done' : ''}`}
              onClick={() => setCurrentQ(i)}
            />
          ))}
        </div>

        {currentQ < totalQ - 1 ? (
          <button className="btn btn-primary" onClick={() => setCurrentQ(c => c + 1)}>
            Next →
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={phase === 'submitting'}
          >
            {phase === 'submitting' ? 'Submitting…' : 'Submit Quiz ✓'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizPage;
