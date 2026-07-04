import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import OTPVerification from '../components/OTPVerification';
import '../styles/registration.css';
import '../styles/mentorRegister.css';
import '../styles/otp.css';

// ── Constants ─────────────────────────────────────────────────────────────────
const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh',
];
const LANGUAGES = ['Telugu','Hindi','English','Tamil','Kannada','Malayalam','Marathi','Other'];
const QUALIFICATIONS = [
  'High School (10th)','Intermediate (12th)','Diploma','B.Tech / B.E.','B.Sc',
  'B.Com','B.A.','M.Tech / M.E.','M.Sc','MBA','M.A.','Ph.D','Other',
];
const ACADEMIC_SUBJECTS = [
  'Mathematics','English','Science','History','Geography','Biology',
  'Physics','Chemistry','Computer Science','Economics','Hindi','Telugu',
  'Social Studies','Environmental Science',
];
const SKILL_WORKSHOPS = [
  'Robotics', 'Coding', 'Web Development', 'AI Basics',
  'Pottery', 'Crochet', 'Drawing', 'Painting', 'Music', 'Dance',
  'Chess', 'Public Speaking', 'Debate', 'Creative Writing', 'Poetry',
  'Photography', 'Video Editing', 'Gardening', 'Yoga', 'Sports',
  'Drama', 'Content Creation', 'Art & Craft',
];
const GRADE_BANDS = ['Grade 1–5','Grade 6–8','Grade 9–10','Intermediate'];
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const TIME_SLOTS = ['Morning (8am–12pm)','Afternoon (12pm–4pm)','Evening (4pm–7pm)','Night (7pm–9pm)'];
const HOURS_OPTIONS = ['1–2 hrs','3–5 hrs','5+ hrs'];
const SESSION_MODES = ['Online','In-person','Both'];
const TOTAL_STEPS = 6;

const STEPS = [
  { icon: '👤', color: '#6366f1', bg: '#eef2ff', title: 'Personal Information', sub: "Let's get to know you better" },
  { icon: '🎓', color: '#ec4899', bg: '#fdf2f8', title: 'Background & Qualification', sub: 'Help us verify your profile' },
  { icon: '🎯', color: '#f59e0b', bg: '#fffbeb', title: 'What You Want to Deliver', sub: 'Choose your volunteering path' },
  { icon: '📅', color: '#6366f1', bg: '#eef2ff', title: 'Availability', sub: 'When can you bridge the gap?' },
  { icon: '❤️', color: '#ef4444', bg: '#fef2f2', title: 'Motivation & Experience', sub: 'Help us understand your drive' },
  { icon: '🛡️', color: '#ec4899', bg: '#fdf2f8', title: 'Verification & Final Steps', sub: "Let's finish the process" },
];

// ── Component ─────────────────────────────────────────────────────────────────
const MentorRegisterPage = () => {
  const [step, setStep] = useState(1);
  const [showOTP, setShowOTP] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { apiClient, login, register } = useAuth();

  const [form, setForm] = useState({
    // Step 1
    fullName: '', age: '', gender: '', phoneNumber: '', whatsappSame: true,
    whatsappNumber: '', email: '', city: '', state: '',
    preferredLanguages: [], password: '', confirmPassword: '',
    // Step 2
    currentStatus: '', highestQualification: '', bio: '',
    collegeName: '', yearOfStudy: '', passedOutYear: '', cgpa: '',
    // Step 3
    mentorshipType: '',
    academicSubjects: [], gradeBands: [], teachingStyle: 'Both',
    boards: [],
    skillWorkshops: [], skillDuration: '30 min', skillFormat: 'Group',
    // Step 4
    availableDays: [], timeSlots: [], hoursPerWeek: '', sessionMode: '',
    // Step 5
    volunteerMotivation: '', hasVolunteered: null, hasTaughtBefore: null, studentGain: '',
    // Step 6
    idProof: null, linkedInProfile: '', githubPortfolio: '',
    emergencyName: '', emergencyNumber: '', emergencyRelation: '',
    agreeConduct: false, agreeAccuracy: false,
  });

  const set = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
  const toggle = (field, value) => setForm(prev => ({
    ...prev,
    [field]: prev[field].includes(value)
      ? prev[field].filter(x => x !== value)
      : [...prev[field], value],
  }));

  // ── Validation ──────────────────────────────────────────────────────────────
  const validateStep = () => {
    if (step === 1) {
      if (!form.fullName.trim()) return 'Full name is required';
      if (!form.age || isNaN(form.age) || +form.age < 16) return 'Valid age (16+) is required';
      if (!form.gender) return 'Gender is required';
      if (!form.phoneNumber.trim()) return 'Mobile number is required';
      if (!form.email.includes('@')) return 'Valid email is required';
      if (!form.city.trim()) return 'City / District is required';
      if (!form.state) return 'State is required';
      if (form.preferredLanguages.length === 0) return 'Select at least one preferred language';
      if (form.password.length < 6) return 'Password must be at least 6 characters';
      if (form.password !== form.confirmPassword) return 'Passwords do not match';
    }
    if (step === 2) {
      if (!form.currentStatus) return 'Current status is required';
      if (form.currentStatus === 'Studying') {
        if (!form.collegeName.trim()) return 'College name is required';
        if (!form.yearOfStudy.trim()) return 'Year of studying is required';
        if (!form.passedOutYear.trim()) return 'Expected graduation / passed out year is required';
        if (!form.cgpa.trim()) return 'CGPA is required';
      }
      if (!form.highestQualification) return 'Highest qualification is required';
      if (!form.bio.trim() || form.bio.trim().length < 20) return 'Bio must be at least 20 characters';
    }
    if (step === 3) {
      if (!form.mentorshipType) return 'Please choose what you want to deliver';
      
      const hasAcademic = form.mentorshipType === 'Academic support' || form.mentorshipType === 'Both' || form.mentorshipType === 'One-time session';
      const hasSkill = form.mentorshipType === 'Skill workshops' || form.mentorshipType === 'Both' || form.mentorshipType === 'One-time session';
      
      if (hasAcademic) {
        if (form.academicSubjects.length === 0) return 'Select at least one academic subject';
        if (form.gradeBands.length === 0) return 'Select at least one grade band';
        if (form.boards.length === 0) return 'Select at least one education board to instruct';
        if (!form.teachingStyle) return 'Select a teaching style';
      }
      if (hasSkill) {
        if (form.skillWorkshops.length === 0) return 'Select at least one skill workshop';
        if (!form.skillDuration) return 'Select workshop duration';
        if (!form.skillFormat) return 'Select workshop format';
      }
    }
    if (step === 4) {
      if (form.availableDays.length === 0) return 'Select at least one available day';
      if (form.timeSlots.length === 0) return 'Select at least one time slot';
      if (!form.hoursPerWeek) return 'Select hours per week';
      if (!form.sessionMode) return 'Select volunteering mode';
    }
    if (step === 5) {
      if (!form.volunteerMotivation.trim() || form.volunteerMotivation.trim().length < 50)
        return 'Motivation must be at least 50 characters';
      if (form.hasVolunteered === null) return 'Please answer the volunteering question';
      if (form.hasTaughtBefore === null) return 'Please answer the teaching experience question';
      if (!form.studentGain.trim()) return 'Please describe what you hope students gain';
    }
    if (step === 6) {
      if (!form.agreeConduct) return 'You must agree to the Code of Conduct';
      if (!form.agreeAccuracy) return 'You must confirm the accuracy of your details';
    }
    return null;
  };

  // ── Navigation ──────────────────────────────────────────────────────────────
  const handleNext = async () => {
    const err = validateStep();
    if (err) { setError(err); return; }
    setError('');
    if (step === 1) {
      try {
        setLoading(true);
        await apiClient.post('/otp/send', { email: form.email });
        setShowOTP(true);
      } catch (e) {
        setError(e.response?.data?.message || 'Error sending OTP');
      } finally { setLoading(false); }
      return;
    }
    setStep(s => s + 1);
  };

  const handleBack = () => {
    setError('');
    if (step === 1) navigate('/login');
    else setStep(s => s - 1);
  };

  const handleSubmit = async () => {
    const err = validateStep();
    if (err) { setError(err); return; }
    try {
      setLoading(true);
      await register({
        fullName: form.fullName, email: form.email,
        password: form.password, phoneNumber: form.phoneNumber,
        role: 'mentor', age: form.age, gender: form.gender,
        preferredLanguage: form.preferredLanguages[0] || '',
        city: form.city, currentStatus: form.currentStatus,
        education: {
          highestQualification: form.highestQualification,
          collegeName: form.collegeName,
          yearOfStudy: form.yearOfStudy,
          passedOutYear: form.passedOutYear,
          cgpa: form.cgpa,
        },
        bio: form.bio, mentorshipType: form.mentorshipType,
        academicSubjects: form.academicSubjects, gradeBands: form.gradeBands,
        boards: form.boards,
        skillWorkshops: form.skillWorkshops, availableDays: form.availableDays,
        sessionPreference: form.sessionMode,
        volunteerMotivation: form.volunteerMotivation,
        previousVolunteeringExperience: form.hasVolunteered,
        previousTeachingExperience: form.hasTaughtBefore,
        linkedInProfile: form.linkedInProfile,
        emergencyContactName: form.emergencyName,
        emergencyContactNumber: form.emergencyNumber,
        emergencyContactRelationship: form.emergencyRelation,
        teachingStyle: form.teachingStyle,
        sessionFormat: form.skillFormat,
      });
      navigate('/dashboard/mentor');
    } catch (e) {
      setError(e.message || 'Registration failed. Please try again.');
    } finally { setLoading(false); }
  };

  if (showOTP) {
    return (
      <OTPVerification
        email={form.email}
        onVerified={() => { setShowOTP(false); setStep(2); }}
        onResend={() => apiClient.post('/otp/send', { email: form.email })}
      />
    );
  }

  const cur = STEPS[step - 1];

  return (
    <div className="mr-shell">
      <div className="mr-card">
        {/* Step header */}
        <div className="mr-step-header">
          <div className="mr-step-icon" style={{ background: cur.bg, color: cur.color }}>{cur.icon}</div>
          <div>
            <h2 className="mr-step-title">{cur.title}</h2>
            <p className="mr-step-sub">{cur.sub}</p>
          </div>
        </div>

        {/* Progress dots */}
        <div className="mr-dots">
          {STEPS.map((_, i) => (
            <div key={i} className={`mr-dot ${i + 1 === step ? 'active' : i + 1 < step ? 'done' : ''}`} />
          ))}
        </div>

        {error && <div className="alert alert-error" style={{ marginBottom: '1.25rem' }}>{error}</div>}

        {/* ── Step 1: Personal Info ── */}
        {step === 1 && <Step1 form={form} set={set} toggle={toggle} />}
        {/* ── Step 2: Background ── */}
        {step === 2 && <Step2 form={form} set={set} />}
        {/* ── Step 3: What to Deliver ── */}
        {step === 3 && <Step3 form={form} set={set} toggle={toggle} />}
        {/* ── Step 4: Availability ── */}
        {step === 4 && <Step4 form={form} set={set} toggle={toggle} />}
        {/* ── Step 5: Motivation ── */}
        {step === 5 && <Step5 form={form} set={set} />}
        {/* ── Step 6: Verification ── */}
        {step === 6 && <Step6 form={form} set={set} />}

        {/* Navigation */}
        <div className="mr-nav">
          <button type="button" className="mr-back-btn" onClick={handleBack} disabled={loading}>
            ← Back
          </button>
          <button
            type="button"
            className="mr-next-btn"
            onClick={step === TOTAL_STEPS ? handleSubmit : handleNext}
            disabled={loading}
          >
            {loading ? 'Processing…' : step === 1 ? 'Next Step →' : step === TOTAL_STEPS ? 'Submit Application ✓' : 'Next Step →'}
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-light)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

// ── Step sub-components ───────────────────────────────────────────────────────

const ToggleBtn = ({ active, onClick, children }) => (
  <button type="button" className={`mr-toggle-btn ${active ? 'active' : ''}`} onClick={onClick}>{children}</button>
);

const Step1 = ({ form, set, toggle }) => (
  <div className="mr-step-body">
    <div className="form-grid-2">
      <div className="form-group"><label>Full Name *</label><input type="text" value={form.fullName} onChange={e => set('fullName', e.target.value)} placeholder="Rahul Sharma" /></div>
      <div className="form-group"><label>Age *</label><input type="number" value={form.age} onChange={e => set('age', e.target.value)} placeholder="21" min="16" max="80" /></div>
    </div>
    <div className="form-group">
      <label>Gender *</label>
      <div className="mr-toggle-group">
        {['Male','Female','Prefer not to say'].map(g => <ToggleBtn key={g} active={form.gender === g} onClick={() => set('gender', g)}>{g}</ToggleBtn>)}
      </div>
    </div>
    <div className="form-grid-2">
      <div className="form-group"><label>Mobile Number (+91) *</label><input type="tel" value={form.phoneNumber} onChange={e => set('phoneNumber', e.target.value)} placeholder="9876543210" /></div>
      <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '0.1rem' }}>
        <label className="mr-check-label">
          <input type="checkbox" checked={form.whatsappSame} onChange={e => set('whatsappSame', e.target.checked)} />
          WhatsApp number same as mobile?
        </label>
      </div>
    </div>
    {!form.whatsappSame && (
      <div className="form-group"><label>WhatsApp Number *</label><input type="tel" value={form.whatsappNumber} onChange={e => set('whatsappNumber', e.target.value)} placeholder="WhatsApp number" /></div>
    )}
    <div className="form-group"><label>Email Address *</label><input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="rahul@example.com" /></div>
    <div className="form-grid-2">
      <div className="form-group"><label>City / District *</label><input type="text" value={form.city} onChange={e => set('city', e.target.value)} placeholder="Hyderabad" /></div>
      <div className="form-group"><label>State *</label>
        <select value={form.state} onChange={e => set('state', e.target.value)}>
          <option value="">Select State</option>
          {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Preferred Language (Select all that apply) *</label>
      <div className="mr-chip-group">
        {LANGUAGES.map(l => <ToggleBtn key={l} active={form.preferredLanguages.includes(l)} onClick={() => toggle('preferredLanguages', l)}>{l}</ToggleBtn>)}
      </div>
    </div>
    <div className="form-grid-2">
      <div className="form-group"><label>Password *</label><input type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="At least 6 characters" /></div>
      <div className="form-group"><label>Confirm Password *</label><input type="password" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} placeholder="Re-enter password" /></div>
    </div>
  </div>
);

const Step2 = ({ form, set }) => (
  <div className="mr-step-body">
    <div className="form-group">
      <label>Current Status *</label>
      <div className="mr-toggle-group">
        {['Studying','Working','Other'].map(s => <ToggleBtn key={s} active={form.currentStatus === s} onClick={() => set('currentStatus', s)}>{s}</ToggleBtn>)}
      </div>
    </div>
    {form.currentStatus === 'Studying' && (
      <div className="form-grid-2">
        <div className="form-group"><label>College Name *</label><input type="text" value={form.collegeName} onChange={e => set('collegeName', e.target.value)} placeholder="IIT Madras, etc." /></div>
        <div className="form-group"><label>Year of Studying *</label><input type="text" value={form.yearOfStudy} onChange={e => set('yearOfStudy', e.target.value)} placeholder="e.g., 3rd Year" /></div>
        <div className="form-group"><label>Passed Out / Graduation Year *</label><input type="text" value={form.passedOutYear} onChange={e => set('passedOutYear', e.target.value)} placeholder="e.g., 2027" /></div>
        <div className="form-group"><label>CGPA *</label><input type="text" value={form.cgpa} onChange={e => set('cgpa', e.target.value)} placeholder="e.g., 8.5" /></div>
      </div>
    )}
    <div className="form-group">
      <label>Highest Qualification Completed *</label>
      <select value={form.highestQualification} onChange={e => set('highestQualification', e.target.value)}>
        <option value="">Select Qualification</option>
        {QUALIFICATIONS.map(q => <option key={q} value={q}>{q}</option>)}
      </select>
    </div>
    <div className="form-group">
      <label>Brief Bio (Max 300 characters) *</label>
      <textarea value={form.bio} onChange={e => set('bio', e.target.value.slice(0, 300))} placeholder="Tell us about yourself…" rows="4" />
      <div style={{ textAlign: 'right', fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>{form.bio.length}/300</div>
    </div>
  </div>
);

const Step3 = ({ form, set, toggle }) => {
  const opts = [
    { value: 'Academic support', icon: '📚', title: 'Academic Support', desc: 'Help with school subjects' },
    { value: 'Skill workshops', icon: '🚀', title: 'Skill Workshops', desc: 'Tech, Arts, Design etc' },
    { value: 'Both', icon: '⭐', title: 'Both (Full Mentor)', desc: 'Academic + Skills' },
    { value: 'One-time session', icon: '🎯', title: 'One-time Session', desc: 'No long commitment' },
  ];

  const showAcademic = form.mentorshipType === 'Academic support' || form.mentorshipType === 'Both' || form.mentorshipType === 'One-time session';
  const showSkill = form.mentorshipType === 'Skill workshops' || form.mentorshipType === 'Both' || form.mentorshipType === 'One-time session';

  return (
    <div className="mr-step-body">
      <div className="mr-deliver-grid">
        {opts.map(o => (
          <button key={o.value} type="button" className={`mr-deliver-card ${form.mentorshipType === o.value ? 'active' : ''}`} onClick={() => set('mentorshipType', o.value)}>
            <span className="deliver-icon">{o.icon}</span>
            <div><strong>{o.title}</strong><p>{o.desc}</p></div>
          </button>
        ))}
      </div>

      {showAcademic && (
        <div className="mr-details-section" style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h4 style={{ color: '#4F46E5', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
            <span style={{ fontSize: '1.4rem' }}>📚</span> Academic Details
          </h4>
          <div className="form-group">
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Subjects you can teach *</label>
            <div className="mr-chip-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {ACADEMIC_SUBJECTS.map(s => (
                <ToggleBtn key={s} active={form.academicSubjects.includes(s)} onClick={() => toggle('academicSubjects', s)}>{s}</ToggleBtn>
              ))}
            </div>
          </div>
          <div className="form-group" style={{ marginTop: '1.5rem' }}>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Grades you are comfortable with *</label>
            <div className="mr-toggle-group" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {GRADE_BANDS.map(g => (
                <ToggleBtn key={g} active={form.gradeBands.includes(g)} onClick={() => toggle('gradeBands', g)}>{g}</ToggleBtn>
              ))}
            </div>
          </div>
          <div className="form-group" style={{ marginTop: '1.5rem' }}>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Boards you want to instruct * (Select all that apply)</label>
            <div className="mr-toggle-group" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {['SSC', 'CBSE', 'ICSE'].map(b => (
                <ToggleBtn key={b} active={form.boards.includes(b)} onClick={() => toggle('boards', b)}>{b}</ToggleBtn>
              ))}
            </div>
          </div>
          <div className="form-group" style={{ marginTop: '1.5rem' }}>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Teaching Style *</label>
            <div className="mr-toggle-group" style={{ display: 'flex', gap: '0.5rem' }}>
              {['1-on-1', 'Small Group', 'Both'].map(style => (
                <ToggleBtn key={style} active={form.teachingStyle === style} onClick={() => set('teachingStyle', style)}>{style}</ToggleBtn>
              ))}
            </div>
          </div>
        </div>
      )}

      {showSkill && (
        <div className="mr-details-section" style={{ marginTop: '2rem', padding: '1.5rem', background: '#fdf2f8', borderRadius: '12px', border: '1px solid #fbcfe8' }}>
          <h4 style={{ color: '#ec4899', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
            <span style={{ fontSize: '1.4rem' }}>🚀</span> Skill Workshop Details
          </h4>
          <div className="form-group">
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Skills you can teach *</label>
            <div className="mr-chip-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {SKILL_WORKSHOPS.map(s => (
                <ToggleBtn key={s} active={form.skillWorkshops.includes(s)} onClick={() => toggle('skillWorkshops', s)}>{s}</ToggleBtn>
              ))}
            </div>
          </div>
          <div className="form-grid-2" style={{ marginTop: '1.5rem' }}>
            <div className="form-group">
              <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Duration *</label>
              <select value={form.skillDuration} onChange={e => set('skillDuration', e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <option value="30 min">30 min</option>
                <option value="45 min">45 min</option>
                <option value="60 min">60 min</option>
                <option value="90 min">90 min</option>
              </select>
            </div>
            <div className="form-group">
              <label style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Format *</label>
              <select value={form.skillFormat} onChange={e => set('skillFormat', e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <option value="Group">Group</option>
                <option value="1-on-1">1-on-1</option>
                <option value="Both">Both</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Step4 = ({ form, set, toggle }) => (
  <div className="mr-step-body">
    <div className="form-group">
      <label>Available Days *</label>
      <div className="mr-day-chips">
        {DAYS.map(d => <button key={d} type="button" className={`mr-day-chip ${form.availableDays.includes(d) ? 'active' : ''}`} onClick={() => toggle('availableDays', d)}>{d[0]}</button>)}
      </div>
    </div>
    <div className="form-group">
      <label>Preferred Time Slots *</label>
      <div className="mr-slot-grid">
        {TIME_SLOTS.map(t => <ToggleBtn key={t} active={form.timeSlots.includes(t)} onClick={() => toggle('timeSlots', t)}>{t}</ToggleBtn>)}
      </div>
    </div>
    <div className="form-group">
      <label>Hours per week *</label>
      <div className="mr-toggle-group">
        {HOURS_OPTIONS.map(h => <ToggleBtn key={h} active={form.hoursPerWeek === h} onClick={() => set('hoursPerWeek', h)}>{h}</ToggleBtn>)}
      </div>
    </div>
    <div className="form-group">
      <label>Volunteering Mode *</label>
      <div className="mr-toggle-group">
        {SESSION_MODES.map(m => <ToggleBtn key={m} active={form.sessionMode === m} onClick={() => set('sessionMode', m)}>{m}</ToggleBtn>)}
      </div>
    </div>
  </div>
);

const Step5 = ({ form, set }) => (
  <div className="mr-step-body">
    <div className="form-group">
      <label>Why do you want to volunteer? (Min 50 chars) *</label>
      <textarea value={form.volunteerMotivation} onChange={e => set('volunteerMotivation', e.target.value)} placeholder="I believe in education equality…" rows="4" />
      <div style={{ textAlign: 'right', fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>{form.volunteerMotivation.length} characters</div>
    </div>
    <div className="form-group">
      <label>Have you volunteered before? *</label>
      <div className="mr-toggle-group">
        <ToggleBtn active={form.hasVolunteered === true} onClick={() => set('hasVolunteered', true)}>Yes</ToggleBtn>
        <ToggleBtn active={form.hasVolunteered === false} onClick={() => set('hasVolunteered', false)}>No</ToggleBtn>
      </div>
    </div>
    <div className="form-group">
      <label>Any prior teaching experience? *</label>
      <div className="mr-toggle-group">
        <ToggleBtn active={form.hasTaughtBefore === true} onClick={() => set('hasTaughtBefore', true)}>Yes</ToggleBtn>
        <ToggleBtn active={form.hasTaughtBefore === false} onClick={() => set('hasTaughtBefore', false)}>No</ToggleBtn>
      </div>
    </div>
    <div className="form-group">
      <label>What do you hope students gain? *</label>
      <textarea value={form.studentGain} onChange={e => set('studentGain', e.target.value)} placeholder="Confidence, conceptual clarity…" rows="3" />
    </div>
  </div>
);

const Step6 = ({ form, set }) => (
  <div className="mr-step-body">
    <div className="form-group">
      <label>Upload ID Proof (College/Work ID / Aadhaar) *</label>
      <label className="mr-upload-box">
        <input type="file" accept=".jpg,.jpeg,.png,.pdf" style={{ display: 'none' }} onChange={e => set('idProof', e.target.files[0])} />
        <div className="mr-upload-icon">⬆️</div>
        <strong>{form.idProof ? form.idProof.name : 'Click to upload file'}</strong>
        <span>Accepts JPG, PNG, PDF (Max 2MB)</span>
      </label>
    </div>
    <div className="form-grid-2">
      <div className="form-group"><label>LinkedIn URL (Optional)</label><input type="url" value={form.linkedInProfile} onChange={e => set('linkedInProfile', e.target.value)} placeholder="https://linkedin.com/in/…" /></div>
      <div className="form-group"><label>GitHub / Portfolio (Optional)</label><input type="url" value={form.githubPortfolio} onChange={e => set('githubPortfolio', e.target.value)} placeholder="https://github.com/…" /></div>
    </div>
    <div className="mr-emergency-box">
      <strong>Emergency Contact</strong>
      <div className="form-grid-3">
        <input type="text" value={form.emergencyName} onChange={e => set('emergencyName', e.target.value)} placeholder="Contact Name" />
        <input type="tel" value={form.emergencyNumber} onChange={e => set('emergencyNumber', e.target.value)} placeholder="Contact Number" />
        <input type="text" value={form.emergencyRelation} onChange={e => set('emergencyRelation', e.target.value)} placeholder="Relationship" />
      </div>
    </div>
    <div className="mr-agree-group">
      <label className="mr-agree-item">
        <input type="checkbox" checked={form.agreeConduct} onChange={e => set('agreeConduct', e.target.checked)} />
        I agree to EduBridge's <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Code of Conduct</span> regarding student safety and professional behavior.
      </label>
      <label className="mr-agree-item">
        <input type="checkbox" checked={form.agreeAccuracy} onChange={e => set('agreeAccuracy', e.target.checked)} />
        I confirm that all details provided are accurate. I understand that false information will lead to immediate rejection.
      </label>
    </div>
  </div>
);

export default MentorRegisterPage;
