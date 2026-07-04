import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import OTPVerification from '../components/OTPVerification';
import '../styles/registration.css';
import '../styles/otp.css';

const ACADEMIC_SUBJECTS = [
  'Mathematics', 'English', 'Science', 'History', 'Geography',
  'Biology', 'Physics', 'Chemistry', 'Computer Science', 'Economics',
  'Hindi', 'Telugu', 'Social Studies', 'Environmental Science',
];
const PROFICIENCY_LEVELS = ['Basic', 'Intermediate', 'Advanced'];
const EXTRA_CURRICULAR_OPTIONS = [
  'Robotics', 'Coding', 'Web Development', 'AI Basics',
  'Pottery', 'Crochet', 'Drawing', 'Painting', 'Music', 'Dance',
  'Chess', 'Public Speaking', 'Debate', 'Creative Writing', 'Poetry',
  'Photography', 'Video Editing', 'Gardening', 'Yoga', 'Sports',
  'Drama', 'Content Creation', 'Art & Craft',
];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const TIME_SLOTS = [
  '6:00 AM – 8:00 AM', '8:00 AM – 10:00 AM', '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM', '2:00 PM – 4:00 PM', '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM', '8:00 PM – 10:00 PM',
];
const GRADES = Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`);
const LANGUAGES = ['Telugu','Hindi','English','Tamil','Kannada','Malayalam','Marathi','Other'];
const TOTAL_STEPS = 5;
const OFFLINE_CONTACT = '+91 98765 43210';

const StudentRegisterPage = () => {
  const [step, setStep] = useState(1);
  const [showOTP, setShowOTP] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { apiClient, login, register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '', email: '', phoneNumber: '', dateOfBirth: '',
    currentGrade: '', schoolName: '', board: '', address: '',
    parentGuardianName: '', parentGuardianPhone: '',
    password: '', confirmPassword: '',
    subjectProficiency: {},
    extraCurricularInterests: [],
    learningMode: 'Online',
    // Offline-specific fields
    offlineFullAddress: '', village: '', mandalDistrict: '',
    state: '', pincode: '', landmark: '',
    hasInternet: null, // true | false | null (not answered yet)
    availableDays: [],
    availableTimeSlots: [],
    preferredLanguages: [],
  });

  const toggleLanguage = (l) =>
    setFormData(prev => ({
      ...prev,
      preferredLanguages: prev.preferredLanguages.includes(l)
        ? prev.preferredLanguages.filter(x => x !== l)
        : [...prev.preferredLanguages, l],
    }));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const toggleSubject = (subject) => {
    setFormData(prev => {
      const updated = { ...prev.subjectProficiency };
      if (updated[subject]) delete updated[subject];
      else updated[subject] = 'Basic';
      return { ...prev, subjectProficiency: updated };
    });
  };
  const setSubjectLevel = (subject, level) =>
    setFormData(prev => ({ ...prev, subjectProficiency: { ...prev.subjectProficiency, [subject]: level } }));
  const toggleExtra = (a) =>
    setFormData(prev => ({
      ...prev,
      extraCurricularInterests: prev.extraCurricularInterests.includes(a)
        ? prev.extraCurricularInterests.filter(x => x !== a)
        : [...prev.extraCurricularInterests, a],
    }));
  const toggleDay = (d) =>
    setFormData(prev => ({
      ...prev,
      availableDays: prev.availableDays.includes(d)
        ? prev.availableDays.filter(x => x !== d)
        : [...prev.availableDays, d],
    }));
  const toggleTimeSlot = (s) =>
    setFormData(prev => ({
      ...prev,
      availableTimeSlots: prev.availableTimeSlots.includes(s)
        ? prev.availableTimeSlots.filter(x => x !== s)
        : [...prev.availableTimeSlots, s],
    }));

  const validateStep = () => {
    if (step === 1) {
      if (!formData.fullName.trim()) return 'Full name is required';
      if (!formData.email.includes('@')) return 'Valid email is required';
      if (!formData.phoneNumber.trim()) return 'Phone number is required';
      if (!formData.dateOfBirth) return 'Date of birth is required';
      if (!formData.currentGrade) return 'Class / Grade is required';
      if (!formData.schoolName.trim()) return 'School name is required';
      if (!formData.board) return 'Education board is required';
      if (formData.preferredLanguages.length === 0) return 'Select at least one preferred language';
      if (!formData.address.trim()) return 'Address is required';
      if (!formData.parentGuardianName.trim()) return 'Parent / Guardian name is required';
      if (!formData.parentGuardianPhone.trim()) return 'Parent / Guardian mobile is required';
      if (formData.password.length < 6) return 'Password must be at least 6 characters';
      if (formData.password !== formData.confirmPassword) return 'Passwords do not match';
    }
    if (step === 2 && Object.keys(formData.subjectProficiency).length === 0)
      return 'Select at least one subject';
    if (step === 4) {
      if (!formData.learningMode) return 'Please select a learning mode';
      if (formData.learningMode === 'Offline' || formData.learningMode === 'Both') {
        if (!formData.offlineFullAddress.trim()) return 'Full address is required for offline sessions';
        if (!formData.village.trim()) return 'Village / Town is required';
        if (!formData.mandalDistrict.trim()) return 'Mandal / District is required';
        if (!formData.state.trim()) return 'State is required';
        if (!formData.pincode.trim()) return 'Pincode is required';
        if (formData.hasInternet === null) return 'Please answer the internet access question';
      }
    }
    if (step === 5) {
      if (formData.availableDays.length === 0) return 'Select at least one available day';
      if (formData.availableTimeSlots.length === 0) return 'Select at least one time slot';
    }
    return null;
  };

  const handleNext = async () => {
    const err = validateStep();
    if (err) { setError(err); return; }
    setError('');

    if (step === 1) {
      try {
        setLoading(true);
        await apiClient.post('/otp/send', { email: formData.email });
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
      const subjectsInterested = Object.keys(formData.subjectProficiency);
      const availableTimeSlots = formData.availableTimeSlots.map(slot => {
        const [startTime, endTime] = slot.split(' – ');
        return { startTime: startTime.trim(), endTime: endTime.trim() };
      });
      await register({
        ...formData,
        role: 'student',
        subjectsInterested,
        availableTimeSlots,
        preferredLanguage: formData.preferredLanguages[0] || '',
      });
      navigate('/quiz');
    } catch (e) {
      setError(e.message || 'Registration failed. Please try again.');
    } finally { setLoading(false); }
  };

  const stepLabels = ['Personal Info', 'Subjects', 'Extra-Curricular', 'Learning Mode', 'Availability'];

  if (showOTP) {
    return (
      <OTPVerification
        email={formData.email}
        onVerified={() => { setShowOTP(false); setStep(2); }}
        onResend={() => apiClient.post('/otp/send', { email: formData.email })}
      />
    );
  }

  const isOffline = formData.learningMode === 'Offline' || formData.learningMode === 'Both';

  return (
    <div className="registration-container">
      <div className="registration-card reg-wide">
        <h1>Student Registration</h1>
        <div className="step-indicator">
          {stepLabels.map((label, i) => (
            <div key={label} className={`step-dot ${i + 1 < step ? 'done' : ''} ${i + 1 === step ? 'active' : ''}`}>
              <div className="dot">{i + 1 < step ? '✓' : i + 1}</div>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="progress-bar" style={{ marginTop: '1rem' }}>
          <div className="progress-fill" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
        </div>
        <p className="progress-text">Step {step} of {TOTAL_STEPS} — {stepLabels[step - 1]}</p>
        {error && <div className="alert alert-error">{error}</div>}

        {/* ── Step 1: Personal Info ── */}
        {step === 1 && (
          <div className="step-content">
            <h3>Personal Information</h3>
            <div className="form-grid-2">
              <div className="form-group"><label>Full Name *</label><input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" /></div>
              <div className="form-group"><label>Email Address *</label><input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com" /></div>
              <div className="form-group"><label>Phone Number *</label><input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="+91 99999 99999" /></div>
              <div className="form-group"><label>Date of Birth *</label><input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} max={new Date().toISOString().split('T')[0]} /></div>
              <div className="form-group"><label>Class (1–12) *</label>
                <select name="currentGrade" value={formData.currentGrade} onChange={handleChange}>
                  <option value="">Select class</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="form-group"><label>Education Board *</label>
                <select name="board" value={formData.board} onChange={handleChange}>
                  <option value="">Select board</option>
                  <option value="SSC">SSC</option>
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}><label>School Name *</label><input type="text" name="schoolName" value={formData.schoolName} onChange={handleChange} placeholder="Your school name" /></div>
            </div>
            <div className="form-group">
              <label>Preferred Language (Select all that apply) *</label>
              <div className="activity-grid">
                {LANGUAGES.map(l => {
                  const selected = formData.preferredLanguages.includes(l);
                  return (
                    <button key={l} type="button" className={`activity-chip ${selected ? 'selected' : ''}`} onClick={() => toggleLanguage(l)}>
                      {selected && <span className="chip-check">✓</span>}{l}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="form-group"><label>Address *</label><textarea name="address" value={formData.address} onChange={handleChange} placeholder="Full address" rows="2" /></div>
            <div className="section-divider"><span>Parent / Guardian Details</span></div>
            <div className="form-grid-2">
              <div className="form-group"><label>Parent / Guardian Name *</label><input type="text" name="parentGuardianName" value={formData.parentGuardianName} onChange={handleChange} placeholder="Parent or guardian's full name" /></div>
              <div className="form-group"><label>Parent / Guardian Mobile *</label><input type="tel" name="parentGuardianPhone" value={formData.parentGuardianPhone} onChange={handleChange} placeholder="+91 99999 99999" /></div>
            </div>
            <div className="section-divider"><span>Account Security</span></div>
            <div className="form-grid-2">
              <div className="form-group"><label>Password *</label><input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="At least 6 characters" /></div>
              <div className="form-group"><label>Confirm Password *</label><input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Re-enter password" /></div>
            </div>
          </div>
        )}

        {/* ── Step 2: Subjects ── */}
        {step === 2 && (
          <div className="step-content">
            <h3>Subjects to Learn</h3>
            <p className="step-hint">Select each subject and choose your current level.</p>
            <div className="subject-grid">
              {ACADEMIC_SUBJECTS.map(subject => {
                const selected = !!formData.subjectProficiency[subject];
                const level = formData.subjectProficiency[subject] || '';
                return (
                  <div key={subject} className={`subject-card ${selected ? 'selected' : ''}`}>
                    <label className="subject-card-header">
                      <input type="checkbox" checked={selected} onChange={() => toggleSubject(subject)} />
                      <span>{subject}</span>
                    </label>
                    {selected && (
                      <div className="level-pills">
                        {PROFICIENCY_LEVELS.map(lv => (
                          <button key={lv} type="button" className={`level-pill ${level === lv ? 'active' : ''}`} onClick={() => setSubjectLevel(subject, lv)}>{lv}</button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {Object.keys(formData.subjectProficiency).length > 0 && (
              <div className="selection-summary">
                <strong>Selected:</strong>{' '}
                {Object.entries(formData.subjectProficiency).map(([s, l]) => (
                  <span key={s} className="summary-tag">{s} <em>({l})</em></span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Step 3: Extra-Curricular ── */}
        {step === 3 && (
          <div className="step-content">
            <h3>Extra-Curricular Activities</h3>
            <p className="step-hint">Choose any activities you're interested in (optional).</p>
            <div className="activity-grid">
              {EXTRA_CURRICULAR_OPTIONS.map(activity => {
                const selected = formData.extraCurricularInterests.includes(activity);
                return (
                  <button key={activity} type="button" className={`activity-chip ${selected ? 'selected' : ''}`} onClick={() => toggleExtra(activity)}>
                    {selected && <span className="chip-check">✓</span>}{activity}
                  </button>
                );
              })}
            </div>
            {formData.extraCurricularInterests.length > 0 && (
              <p className="selection-count">{formData.extraCurricularInterests.length} activit{formData.extraCurricularInterests.length > 1 ? 'ies' : 'y'} selected</p>
            )}
          </div>
        )}

        {/* ── Step 4: Learning Mode ── */}
        {step === 4 && (
          <div className="step-content">
            <h3>Preferred Learning Mode</h3>
            <p className="step-hint">How would you like to attend your sessions?</p>
            <div className="mode-cards">
              {[
                { value: 'Online', icon: '💻', title: 'Online', desc: 'Live sessions via video call from anywhere.' },
                { value: 'Offline', icon: '🏫', title: 'Offline', desc: 'In-person sessions at a nearby location.' },
                { value: 'Both', icon: '🔄', title: 'Hybrid', desc: 'Mix of online and in-person sessions.' },
              ].map(({ value, icon, title, desc }) => (
                <label key={value} className={`mode-card ${formData.learningMode === value ? 'selected' : ''}`}>
                  <input type="radio" name="learningMode" value={value} checked={formData.learningMode === value} onChange={handleChange} />
                  <span className="mode-icon">{icon}</span>
                  <span className="mode-title">{title}</span>
                  <span className="mode-desc">{desc}</span>
                </label>
              ))}
            </div>

            {/* Offline address fields */}
            {isOffline && (
              <div className="offline-fields">
                <div className="section-divider"><span>Offline Session Details</span></div>
                <div className="form-group"><label>Full Address *</label><textarea name="offlineFullAddress" value={formData.offlineFullAddress} onChange={handleChange} placeholder="Door No., Street Name" rows="2" /></div>
                <div className="form-grid-2">
                  <div className="form-group"><label>Village / Town *</label><input type="text" name="village" value={formData.village} onChange={handleChange} placeholder="Village or Town" /></div>
                  <div className="form-group"><label>Mandal / District *</label><input type="text" name="mandalDistrict" value={formData.mandalDistrict} onChange={handleChange} placeholder="Mandal / District" /></div>
                  <div className="form-group"><label>State *</label><input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State" /></div>
                  <div className="form-group"><label>Pincode *</label><input type="text" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="6-digit pincode" maxLength="6" /></div>
                </div>
                <div className="form-group"><label>Landmark (Optional)</label><input type="text" name="landmark" value={formData.landmark} onChange={handleChange} placeholder="Nearby landmark" /></div>

                {/* Internet access question */}
                <div className="section-divider"><span>Internet Access</span></div>
                <p className="step-hint" style={{ marginBottom: '1rem' }}>Do you have internet access and a device at home?</p>
                <div className="internet-choice">
                  <label className={`internet-option ${formData.hasInternet === true ? 'selected' : ''}`}>
                    <input type="radio" name="hasInternet" checked={formData.hasInternet === true} onChange={() => setFormData(p => ({ ...p, hasInternet: true }))} />
                    <span className="int-icon">✅</span>
                    <div><strong>Yes, I have internet</strong><p>Continue registration normally.</p></div>
                  </label>
                  <label className={`internet-option ${formData.hasInternet === false ? 'selected' : ''}`}>
                    <input type="radio" name="hasInternet" checked={formData.hasInternet === false} onChange={() => setFormData(p => ({ ...p, hasInternet: false }))} />
                    <span className="int-icon">📵</span>
                    <div><strong>No internet access</strong><p>Our coordinator will reach out to arrange offline sessions.</p></div>
                  </label>
                </div>

                {formData.hasInternet === false && (
                  <div className="no-internet-notice">
                    <span>📞</span>
                    <div>
                      <strong>Please call us to register for offline sessions:</strong>
                      <a href={`tel:${OFFLINE_CONTACT.replace(/\s/g, '')}`} className="contact-number">{OFFLINE_CONTACT}</a>
                      <p>Our coordinator will help you complete the process without internet.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── Step 5: Availability ── */}
        {step === 5 && !(isOffline && formData.hasInternet === false) && (
          <div className="step-content">
            <h3>Availability</h3>
            <p className="step-hint">When are you free for mentorship sessions?</p>
            <div className="form-group">
              <label>Available Days *</label>
              <div className="day-chips">
                {DAYS.map(day => (
                  <button key={day} type="button" className={`day-chip ${formData.availableDays.includes(day) ? 'selected' : ''}`} onClick={() => toggleDay(day)}>
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label>Preferred Time Slots *</label>
              <div className="timeslot-grid">
                {TIME_SLOTS.map(slot => (
                  <button key={slot} type="button" className={`timeslot-chip ${formData.availableTimeSlots.includes(slot) ? 'selected' : ''}`} onClick={() => toggleTimeSlot(slot)}>
                    {formData.availableTimeSlots.includes(slot) && <span>✓ </span>}{slot}
                  </button>
                ))}
              </div>
            </div>
            {(formData.availableDays.length > 0 || formData.availableTimeSlots.length > 0) && (
              <div className="selection-summary" style={{ marginTop: '1rem' }}>
                {formData.availableDays.length > 0 && <div><strong>Days:</strong> {formData.availableDays.join(', ')}</div>}
                {formData.availableTimeSlots.length > 0 && <div style={{ marginTop: '0.25rem' }}><strong>Slots:</strong> {formData.availableTimeSlots.join(' | ')}</div>}
              </div>
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="form-buttons" style={{ marginTop: '2rem' }}>
          <button type="button" onClick={handleBack} className="btn btn-outline" disabled={loading}>← Back</button>
          {/* If no internet selected, disable Next/Submit on step 4 */}
          {!(step === 4 && isOffline && formData.hasInternet === false) && (
            <button type="button" onClick={step === TOTAL_STEPS ? handleSubmit : handleNext} className="btn btn-primary" disabled={loading}>
              {loading ? 'Processing...' : step === 1 ? 'Send OTP & Continue →' : step === TOTAL_STEPS ? 'Complete Registration' : 'Next →'}
            </button>
          )}
        </div>
        <p className="auth-footer" style={{ marginTop: '1.5rem' }}>Already have an account? <Link to="/login">Login here</Link></p>
      </div>
    </div>
  );
};

export default StudentRegisterPage;
