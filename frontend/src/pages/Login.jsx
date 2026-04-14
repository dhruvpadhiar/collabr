import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api';
import OtpInput from '../components/OtpInput';

export default function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (token) navigate('/dashboard', { replace: true });
  }, [navigate]);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [userType, setUserType] = useState('business');
  const [identifier, setIdentifier] = useState(''); 
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // OTP state
  const [otpData, setOtpData] = useState(null); 
  const [otp, setOtp] = useState('');
  const [resendCooldown, setResendCooldown] = useState(30);

  useEffect(() => {
    if (step !== 2) return;
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [step, resendCooldown]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!identifier.trim()) return setError('Email or phone is required.');
    
    if (userType === 'business') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(identifier)) {
        return setError('Please enter a valid email address.');
      }
    } else {
      if (!identifier.includes('@') && !/^\+?[0-9]{10,15}$/.test(identifier.replace(/[\s-]/g, ''))) {
        return setError('Please enter a valid email or phone number.');
      }
    }

    if (password.length < 6) return setError('Password must be at least 6 characters.');

    setLoading(true);
    try {
      const payload = { password, userType };
      if (identifier.includes('@')) {
        payload.email = identifier;
      } else {
        if (userType === 'business') payload.email = identifier;
        else payload.phone = identifier;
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

  const handleOtpComplete = (otpCode) => {
    // Auto submit
    handleVerify(otpCode);
  };

  const handleVerify = async (otpCode) => {
    const codeToVerify = typeof otpCode === 'string' ? otpCode : otp;
    setError('');
    
    if (codeToVerify.length !== 6 || !/^\d{6}$/.test(codeToVerify)) {
      setError('Enter the complete 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', {
        otp: codeToVerify,
        userId: otpData.userId,
        userType: otpData.userType,
      });

      localStorage.setItem('collabr_token', data.token);
      localStorage.setItem('collabr_userType', data.userType);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed');
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    try {
      await api.post('/auth/resend-otp', {
        userId: otpData.userId,
        userType: otpData.userType,
      });
      setResendCooldown(30);
      setOtp('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
    }
  };

  return (
    <div className="form-page">
      <motion.div 
        className="form-card" 
        style={{ maxWidth: 440 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="var(--color-primary)" />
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

        {step === 1 && (
          <motion.form 
            onSubmit={handleLogin}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="user-type-toggle">
              <button type="button" className={userType === 'business' ? 'active' : ''} onClick={() => setUserType('business')}>
                Business
              </button>
              <button type="button" className={userType === 'influencer' ? 'active' : ''} onClick={() => setUserType('influencer')}>
                Influencer
              </button>
            </div>

            <div className="form-group">
              <label>{userType === 'business' ? 'Email' : 'Email or Phone'}</label>
              <input
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={userType === 'business' ? 'you@business.com' : 'Email or phone number'}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, fontSize: '0.85rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                Remember me
              </label>
              <a href="#" onClick={(e) => e.preventDefault()} style={{ fontWeight: 600 }}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Log In'}
            </button>
          </motion.form>
        )}

        {step === 2 && (
          <motion.form 
            onSubmit={(e) => { e.preventDefault(); handleVerify(); }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <OtpInput 
              value={otp} 
              onChange={setOtp} 
              onComplete={handleOtpComplete} 
            />

            <button type="submit" className="btn btn-primary" disabled={loading || otp.length !== 6}>
              {loading ? <span className="spinner" /> : 'Verify & Log In'}
            </button>

            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <button 
                type="button" 
                disabled={resendCooldown > 0} 
                onClick={handleResend}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: resendCooldown > 0 ? 'var(--color-text-muted)' : 'var(--color-primary)', 
                  fontWeight: 600, 
                  cursor: resendCooldown > 0 ? 'not-allowed' : 'pointer',
                  fontSize: '0.85rem'
                }}
              >
                {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Resend OTP'}
              </button>
            </div>
          </motion.form>
        )}

        <p className="form-footer">
          Don't have an account?{' '}
          <Link to="/signup/business">Sign up</Link>
        </p>
      </motion.div>
    </div>
  );
}
