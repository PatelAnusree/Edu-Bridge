import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function OTPVerification({ email, onVerified, onResend }) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(300); // 5 minutes
  const [isResending, setIsResending] = useState(false);
  const { apiClient } = useAuth();

  useEffect(() => {
    // Countdown timer
    if (timer > 0) {
      const interval = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');

    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      return;
    }

    try {
      setLoading(true);
      const response = await apiClient.post('/otp/verify', {
        email,
        otp,
      });

      if (response.data.success) {
        onVerified();
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error verifying OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setIsResending(true);
      if (onResend) {
        await onResend();
      } else {
        await apiClient.post('/otp/send', { email });
      }
      setTimer(300); // Reset timer
      setOtp('');
      setError('');
      alert('OTP resent to your email');
    } catch (err) {
      setError('Error resending OTP');
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = () => {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h2>Verify Your Email</h2>
        <p className="otp-email">We sent an OTP to: <strong>{email}</strong></p>

        <form onSubmit={handleVerify}>
          <div className="form-group">
            <label htmlFor="otp">Enter 6-digit OTP *</label>
            <input
              type="text"
              id="otp"
              name="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength="6"
              disabled={loading}
              className="otp-input"
              autoFocus
            />
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="btn btn-primary"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>

        <div className="otp-footer">
          <p className="timer">Expires in: <strong>{formatTime()}</strong></p>
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending || timer > 240} // Allow resend only after 1 minute
            className="btn-link"
          >
            {isResending ? 'Resending...' : 'Resend OTP'}
          </button>
        </div>
      </div>
    </div>
  );
}
