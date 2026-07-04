import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/studentDashboard.css';

// ── Sidebar nav items ─────────────────────────────────────────────────────────
const NAV = [
  { key: 'home',        icon: '🏠', label: 'Dashboard' },
  { key: 'mentors',     icon: '⭐', label: 'Recommended Mentors' },
  { key: 'my-mentors',  icon: '👨‍🏫', label: 'My Mentors' },
  { key: 'quiz',        icon: '📝', label: 'Quizzes' },
  { key: 'resources',   icon: '📚', label: 'Resources' },
  { key: 'activities',  icon: '🎯', label: 'Extra-Curricular' },
  { key: 'ai-buddy',    icon: '🤖', label: 'AI Chat Buddy' },
  { key: 'profile',     icon: '👤', label: 'Profile' },
];

// ── Small reusable widgets ────────────────────────────────────────────────────
const StatCard = ({ icon, label, value, sub, color }) => (
  <div className="stat-card" style={{ borderColor: color }}>
    <div className="stat-icon" style={{ background: color + '20', color }}>{icon}</div>
    <div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  </div>
);

const ProgressBar = ({ label, value, color = 'var(--primary)' }) => (
  <div className="progress-row">
    <div className="progress-row-label">
      <span>{label}</span><span>{value}%</span>
    </div>
    <div className="progress-track">
      <div className="progress-track-fill" style={{ width: `${value}%`, background: color }} />
    </div>
  </div>
);

const NotifItem = ({ title, message }) => (
  <div className="notif-item">
    <div className="notif-dot" />
    <div>
      <div className="notif-title">{title}</div>
      <div className="notif-msg">{message}</div>
    </div>
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
const StudentDashboard = () => {
  const { user, logout, apiClient } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    apiClient.get('/students/dashboard')
      .then(r => setData(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [apiClient]);

  const handleLogout = () => { logout(); navigate('/login'); };

  const levelColor = { Beginner: '#10B981', Intermediate: '#F59E0B', Advanced: '#EF4444' };
  const lc = levelColor[data?.student?.currentLevel] || 'var(--primary)';

  return (
    <div className="sd-shell">
      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <aside className={`sd-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sd-brand">
          <span className="brand-logo">🎓</span>
          <span className="brand-name">EduBridge</span>
        </div>

        <nav className="sd-nav">
          {NAV.map(({ key, icon, label }) => (
            <button
              key={key}
              className={`sd-nav-item ${activeTab === key ? 'active' : ''}`}
              onClick={() => { setActiveTab(key); setSidebarOpen(false); }}
            >
              <span className="nav-icon">{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <button className="sd-logout" onClick={handleLogout}>
          <span>🚪</span> Logout
        </button>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="sd-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* ── Main area ────────────────────────────────────────────────────── */}
      <div className="sd-main">
        {/* Top bar */}
        <header className="sd-topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(o => !o)}>☰</button>
          <h2 className="sd-page-title">
            {NAV.find(n => n.key === activeTab)?.label || 'Dashboard'}
          </h2>
          <div className="topbar-right">
            {data?.notificationCount > 0 && (
              <div className="notif-bell" onClick={() => setActiveTab('home')}>
                🔔 <span className="notif-badge">{data.notificationCount}</span>
              </div>
            )}
            <div className="topbar-user">
              <div className="avatar">{user?.fullName?.[0]?.toUpperCase()}</div>
              <span>{user?.fullName}</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="sd-content">
          {loading ? (
            <div className="sd-loading"><div className="spinner" /><p>Loading dashboard…</p></div>
          ) : (
            <TabContent
              tab={activeTab}
              data={data}
              user={user}
              lc={lc}
              navigate={navigate}
              setActiveTab={setActiveTab}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="sd-footer">
          <div className="sd-footer-inner">
            <span>© {new Date().getFullYear()} EduBridge. All rights reserved.</span>
            <div className="sd-footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Support</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

// ── Tab router ────────────────────────────────────────────────────────────────
const TabContent = ({ tab, data, user, lc, navigate, setActiveTab }) => {
  const quizDone = data?.student?.quizCompleted;

  // Tabs that require at least one quiz before unlocking
  const GATED = ['mentors', 'my-mentors', 'resources'];

  if (GATED.includes(tab) && !quizDone) {
    return (
      <div className="tab-section">
        <div className="quiz-gate">
          <div className="quiz-gate-icon">🔒</div>
          <h3>Complete a Quiz First</h3>
          <p>Take at least one subject quiz to unlock mentor matching and resources. This helps us find the best mentors for your level.</p>
          <button className="btn btn-primary" onClick={() => navigate('/quiz')}>
            Go to Quizzes →
          </button>
        </div>
      </div>
    );
  }

  switch (tab) {
    case 'home':       return <HomeTab data={data} user={user} lc={lc} navigate={navigate} setActiveTab={setActiveTab} />;
    case 'mentors':    return <MentorsTab mentors={data?.recommendedMentors} />;
    case 'my-mentors': return <MyMentorsTab mentors={data?.myMentors} />;
    case 'quiz':       return <QuizTab navigate={navigate} />;
    case 'resources':  return <PlaceholderTab icon="📚" title="Resources" msg="Learning resources and study materials will appear here." />;
    case 'activities': return <ActivitiesTab interests={data?.student?.extraCurricularInterests} />;
    case 'ai-buddy':   return <AIBuddyTab />;
    case 'profile':    return <ProfileTab student={data?.student} user={user} />;
    default:           return null;
  }
};

// ── Home Tab ──────────────────────────────────────────────────────────────────
const HomeTab = ({ data, user, lc, navigate, setActiveTab }) => {
  const s = data?.student || {};
  const quizDone = s.quizCompleted;

  return (
    <div className="home-tab">
      {/* Welcome card */}
      <div className="welcome-card" style={{ borderLeftColor: lc }}>
        <div className="welcome-text">
          <h2>Welcome back, {user?.fullName?.split(' ')[0]}! 👋</h2>
          <p>{s.schoolName || 'EduBridge Student'} · {s.currentGrade || ''} · {s.learningMode || ''}</p>
        </div>
        <div className="welcome-level" style={{ background: lc }}>
          {s.currentLevel || 'Beginner'}
        </div>
      </div>

      {/* Quiz CTA — show if no quiz taken yet */}
      {!quizDone && (
        <div className="quiz-cta-banner">
          <div>
            <strong>📝 Take Your First Quiz!</strong>
            <p>Complete subject quizzes to get a personalised level and unlock mentor matching.</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/quiz')}>
            Start Quizzes →
          </button>
        </div>
      )}

      {/* Stat cards */}
      <div className="stats-row">
        <StatCard icon="🔥" label="Daily Streak" value={`${s.dailyStreak || 0} days`} color="#EF4444" />
        <StatCard icon="⭐" label="Total Points" value={s.totalPoints || 0} color="#F59E0B" />
        <StatCard icon="📊" label="Level" value={s.currentLevel || 'Beginner'} color={lc} />
        <StatCard icon="📝" label="Quizzes Taken" value={data?.quizResults?.length || 0} color="#06B6D4" />
      </div>

      {/* Main grid */}
      <div className="home-grid">
        {/* Subject progress */}
        <div className="home-card">
          <div className="card-header">
            <h3>📈 Subject Progress</h3>
            <button className="card-link" onClick={() => setActiveTab('quiz')}>Take Quiz</button>
          </div>
          {data?.subjectProgress?.length > 0 ? (
            data.subjectProgress.map(sp => (
              <ProgressBar key={sp.subject} label={sp.subject} value={sp.avgScore} />
            ))
          ) : (
            <p className="card-empty">No quiz results yet. Take a quiz to see your progress!</p>
          )}
        </div>

        {/* Weekly activity */}
        <div className="home-card">
          <h3>📅 Weekly Activity</h3>
          <div className="weekly-chart">
            {(data?.weeklyActivity || []).map((d, i) => (
              <div key={i} className="week-bar-col">
                <div className="week-bar-wrap">
                  <div
                    className="week-bar"
                    style={{ height: `${Math.max(d.quizzes * 20, 4)}px` }}
                    title={`${d.quizzes} quiz${d.quizzes !== 1 ? 'zes' : ''}`}
                  />
                </div>
                <span className="week-label">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended mentors preview */}
        <div className="home-card">
          <div className="card-header">
            <h3>⭐ Recommended Mentors</h3>
            <button className="card-link" onClick={() => setActiveTab('mentors')}>See all</button>
          </div>
          {data?.recommendedMentors?.length > 0 ? (
            data.recommendedMentors.slice(0, 3).map(m => (
              <MentorRow key={m.matchId} match={m} />
            ))
          ) : (
            <p className="card-empty">Complete quizzes first to get mentor recommendations.</p>
          )}
        </div>

        {/* Upcoming sessions */}
        <div className="home-card">
          <h3>📅 Upcoming Sessions</h3>
          {data?.upcomingSessions?.length > 0 ? (
            data.upcomingSessions.map(s => (
              <div key={s._id} className="session-row">
                <div className="session-mentor">{s.mentorId?.userId?.fullName || 'Mentor'}</div>
                <div className="session-date">{new Date(s.scheduledDate).toLocaleDateString()}</div>
                <span className="session-tag">{s.subject}</span>
              </div>
            ))
          ) : (
            <p className="card-empty">No upcoming sessions yet.</p>
          )}
        </div>

        {/* Quiz score overview */}
        <div className="home-card">
          <div className="card-header">
            <h3>🏆 Recent Quiz Scores</h3>
            <button className="card-link" onClick={() => navigate('/quiz')}>More</button>
          </div>
          {data?.quizResults?.length > 0 ? (
            data.quizResults.slice(0, 4).map(r => (
              <div key={r._id} className="quiz-result-row">
                <div>
                  <div className="qr-title">{r.quizId?.title || 'Quiz'}</div>
                  <div className="qr-sub">{r.quizId?.subject}</div>
                </div>
                <div className={`qr-score ${r.isPassed ? 'pass' : 'fail'}`}>{r.percentage}%</div>
              </div>
            ))
          ) : (
            <p className="card-empty">No quizzes taken yet.</p>
          )}
        </div>

        {/* Notifications */}
        <div className="home-card">
          <h3>🔔 Notifications</h3>
          {data?.notifications?.length > 0 ? (
            data.notifications.map(n => (
              <NotifItem key={n._id} title={n.title} message={n.message} />
            ))
          ) : (
            <p className="card-empty">You're all caught up! No new notifications.</p>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Mentor row helper ─────────────────────────────────────────────────────────
const MentorRow = ({ match: m }) => (
  <div className="mentor-row">
    <div className="mentor-avatar">{m.mentor?.name?.[0]?.toUpperCase() || 'M'}</div>
    <div className="mentor-info">
      <div className="mentor-name">{m.mentor?.name || 'Mentor'}</div>
      <div className="mentor-subjects">{m.mentor?.subjects?.slice(0, 2).join(', ')}</div>
    </div>
    <div className="mentor-score-badge">{m.matchScore}%</div>
  </div>
);

// ── Mentors Tab ───────────────────────────────────────────────────────────────
const MentorsTab = ({ mentors }) => (
  <div className="tab-section">
    <h2>⭐ Recommended Mentors</h2>
    <p className="tab-desc">Mentors matched to your subjects, grade, and learning level.</p>
    {!mentors?.length ? (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3>No matches yet</h3>
        <p>Complete your quizzes to unlock personalised mentor recommendations.</p>
      </div>
    ) : (
      <div className="mentor-cards">
        {mentors.map(m => (
          <div key={m.matchId} className="mentor-card">
            <div className="mc-top">
              <div className="mc-avatar">{m.mentor?.name?.[0]?.toUpperCase()}</div>
              <div>
                <div className="mc-name">{m.mentor?.name}</div>
                <div className="mc-cat">{m.matchCategory}</div>
              </div>
              <div className="mc-score">{m.matchScore}%</div>
            </div>
            {m.mentor?.bio && <p className="mc-bio">{m.mentor.bio}</p>}
            <div className="mc-subjects">
              {m.mentor?.subjects?.map(s => <span key={s} className="subject-tag">{s}</span>)}
            </div>
            <div className="mc-rating">⭐ {m.mentor?.rating?.toFixed(1) || 'New'}</div>
            <button className="btn btn-primary mc-btn">Request Mentor</button>
          </div>
        ))}
      </div>
    )}
  </div>
);

// ── My Mentors Tab ────────────────────────────────────────────────────────────
const MyMentorsTab = ({ mentors }) => (
  <div className="tab-section">
    <h2>👨‍🏫 My Mentors</h2>
    {!mentors?.length ? (
      <div className="empty-state">
        <div className="empty-icon">👨‍🏫</div>
        <h3>No active mentors yet</h3>
        <p>Request a mentor from your recommendations to get started.</p>
      </div>
    ) : (
      <div className="mentor-cards">
        {mentors.map(m => (
          <div key={m._id} className="mentor-card">
            <div className="mc-avatar">{m.mentorId?.userId?.fullName?.[0]}</div>
            <div className="mc-name">{m.mentorId?.userId?.fullName}</div>
            <span className={`status-tag ${m.status?.toLowerCase()}`}>{m.status}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

// ── Quiz Tab ──────────────────────────────────────────────────────────────────
const QuizTab = ({ navigate }) => {
  const { apiClient } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get('/students/my-quizzes')
      .then(r => setQuizzes(r.data.quizzes || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [apiClient]);

  const diffColor = { Easy: '#10B981', Medium: '#F59E0B', Hard: '#EF4444' };

  return (
    <div className="tab-section">
      <h2>📝 Your Quizzes</h2>
      <p className="tab-desc">Quizzes for your chosen subjects. Complete them to determine your level.</p>
      {loading ? <div className="spinner" /> : (
        <div className="quiz-tab-grid">
          {quizzes.length === 0 && <p className="card-empty">No quizzes available for your subjects yet.</p>}
          {quizzes.map(q => (
            <div key={q._id} className={`quiz-tab-card ${q.isTaken ? 'taken' : ''}`}>
              <div className="qtc-top">
                <span className="qtc-subject">{q.subject}</span>
                <span className="qtc-diff" style={{ color: diffColor[q.difficultyLevel] }}>{q.difficultyLevel}</span>
              </div>
              <h4>{q.title}</h4>
              <div className="qtc-meta">⏱ {q.duration} min · ❓ {q.questions?.length} Qs</div>
              {q.isTaken
                ? <div className="qtc-done">✅ Completed</div>
                : <button className="btn btn-primary qtc-btn" onClick={() => navigate(`/quiz/${q._id}`)}>Start →</button>
              }
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ── Activities Tab ────────────────────────────────────────────────────────────
const ActivitiesTab = ({ interests }) => (
  <div className="tab-section">
    <h2>🎯 Extra-Curricular Activities</h2>
    <p className="tab-desc">Activities you're interested in based on your registration.</p>
    {interests?.length > 0 ? (
      <div className="activities-grid">
        {interests.map(a => (
          <div key={a} className="activity-card">
            <div className="ac-icon">🎨</div>
            <div className="ac-name">{a}</div>
          </div>
        ))}
      </div>
    ) : (
      <div className="empty-state">
        <div className="empty-icon">🎯</div>
        <p>No activities selected during registration.</p>
      </div>
    )}
  </div>
);

// ── AI Buddy Tab ──────────────────────────────────────────────────────────────
const AIBuddyTab = () => {
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hi! I\'m your AI Study Buddy 🤖 Ask me anything about your subjects or learning!' },
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages(prev => [
      ...prev,
      { from: 'user', text: input },
      { from: 'ai', text: '🚧 AI integration coming soon! I\'ll be able to answer your questions shortly.' },
    ]);
    setInput('');
  };

  return (
    <div className="tab-section ai-tab">
      <h2>🤖 AI Chat Buddy</h2>
      <div className="ai-chat-box">
        <div className="ai-messages">
          {messages.map((m, i) => (
            <div key={i} className={`ai-msg ${m.from}`}>
              {m.from === 'ai' && <div className="ai-avatar">🤖</div>}
              <div className="ai-bubble">{m.text}</div>
            </div>
          ))}
        </div>
        <div className="ai-input-row">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Ask your AI buddy something…"
          />
          <button className="btn btn-primary" onClick={send}>Send</button>
        </div>
      </div>
    </div>
  );
};

// ── Profile Tab ───────────────────────────────────────────────────────────────
const ProfileTab = ({ student, user }) => (
  <div className="tab-section">
    <h2>👤 My Profile</h2>
    <div className="profile-card">
      <div className="profile-avatar-lg">{user?.fullName?.[0]?.toUpperCase()}</div>
      <h3>{user?.fullName}</h3>
      <p>{user?.email}</p>
      <div className="profile-details">
        {[
          ['School', student?.schoolName],
          ['Class', student?.currentGrade],
          ['Learning Mode', student?.learningMode],
          ['Level', student?.currentLevel],
          ['Daily Streak', `${student?.dailyStreak || 0} days 🔥`],
          ['Total Points', `${student?.totalPoints || 0} ⭐`],
        ].map(([k, v]) => v && (
          <div key={k} className="profile-row">
            <span className="pr-key">{k}</span>
            <span className="pr-val">{v}</span>
          </div>
        ))}
      </div>
      {student?.subjectsInterested?.length > 0 && (
        <div className="profile-subjects">
          <strong>Subjects:</strong>
          <div className="subjects-wrap">
            {student.subjectsInterested.map(s => <span key={s} className="subject-tag">{s}</span>)}
          </div>
        </div>
      )}
    </div>
  </div>
);

// ── Placeholder for unbuilt tabs ──────────────────────────────────────────────
const PlaceholderTab = ({ icon, title, msg }) => (
  <div className="tab-section">
    <h2>{icon} {title}</h2>
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{msg}</p>
    </div>
  </div>
);

export default StudentDashboard;
