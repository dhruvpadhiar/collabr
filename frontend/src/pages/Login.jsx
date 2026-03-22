import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (token) navigate('/dashboard', { replace: true });
  }, [navigate]);

  // Step 1 = credentials, Step 2 = OTP
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [userType, setUserType] = useState('business');
  const [identifier, setIdentifier] = useState(''); // email or phone
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // OTP state
  const [otpData, setOtpData] = useState(null); // { userId, userType, otpSentTo }
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resendCooldown, setResendCooldown] = useState(30);
  const otpRefs = useRef([]);

  // Cooldown timer for resend
  useEffect(() => {
    if (step !== 2) return;
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [step, resendCooldown]);

  // ---- Step 1: Submit credentials ----
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // --- Frontend Validation (Step 1) ---
    if (!identifier.trim()) {
      return setError('Email or phone is required.');
    }
    
    // If business, must be email
    if (userType === 'business') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(identifier)) {
        return setError('Please enter a valid email address.');
      }
    } else {
      // If influencer, can be either. Check rough format:
      if (!identifier.includes('@') && !/^\+?[0-9]{10,15}$/.test(identifier.replace(/[\s-]/g, ''))) {
        return setError('Please enter a valid email or phone number.');
      }
    }

    if (password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    // --- End Validation (Step 1) ---

    setLoading(true);

    try {
      const payload = { password, userType };
      // Determine if identifier is email or phone
      if (identifier.includes('@')) {
        payload.email = identifier;
      } else {
        if (userType === 'business') {
          payload.email = identifier; // business requires email
        } else {
          payload.phone = identifier;
        }
      }

      const { data } = await api.post('/auth/login', payload);
      setOtpData(data.data);
      setStep(2);
      setResendCooldown(30);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  // ---- OTP input handling ----
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // digits only
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    // Auto-focus next
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // ---- Step 2: Verify OTP ----
  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    const otpCode = otp.join('');
    
    // --- Frontend Validation (Step 2) ---
    if (otpCode.length !== 6 || !/^\d{6}$/.test(otpCode)) {
      setError('Enter the complete 6-digit valid OTP');
      return;
    }
    // --- End Validation (Step 2) ---

    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', {
        otp: otpCode,
        userId: otpData.userId,
        userType: otpData.userType,
      });

      localStorage.setItem('collabr_token', data.token);
      localStorage.setItem('collabr_userType', data.userType);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  // ---- Resend OTP ----
  const handleResend = async () => {
    setError('');
    try {
      await api.post('/auth/resend-otp', {
        userId: otpData.userId,
        userType: otpData.userType,
      });
      setResendCooldown(30);
      setOtp(['', '', '', '', '', '']);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
    }
  };

  return (
    <div className="form-page">
      <div className="form-card" style={{ maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="#7c5cfc" />
            <path d="M8 14c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="14" cy="14" r="2" fill="#fff" />
          </svg>
          <h1>{step === 1 ? 'Welcome Back' : 'Verify OTP'}</h1>
        </div>

        <p className="subtitle">
          {step === 1
            ? 'Log in to your Collabr account.'
            : `Enter the 6-digit code sent to ${otpData?.otpSentTo || 'your device'}.`}
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        {/* ===== Step 1: Credentials ===== */}
        {step === 1 && (
          <form onSubmit={handleLogin}>
            {/* User type toggle */}
            <div className="user-type-toggle">
              <button type="button" className={userType === 'business' ? 'active' : ''} onClick={() => setUserType('business')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 4, verticalAlign: 'middle' }}>
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                Business
              </button>
              <button type="button" className={userType === 'influencer' ? 'active' : ''} onClick={() => setUserType('influencer')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 4, verticalAlign: 'middle' }}>
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                Influencer
              </button>
            </div>

            <div className="form-group">
              <label>{userType === 'business' ? 'Email' : 'Email or Phone'}</label>
              <input
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={userType === 'business' ? 'you@business.com' : 'Email or phone number'}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>

            <div className="form-helpers">
              <label>
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                Remember me
              </label>
              <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Log In'}
            </button>
          </form>
        )}

        {/* ===== Step 2: OTP ===== */}
        {step === 2 && (
          <form onSubmit={handleVerify}>
            <div className="otp-group">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (otpRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  autoFocus={i === 0}
                />
              ))}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Verify & Log In'}
            </button>

            <div className="resend-link">
              <button type="button" disabled={resendCooldown > 0} onClick={handleResend}>
                {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}

        <p className="form-footer">
          Don't have an account?{' '}
          <Link to="/signup/business">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
