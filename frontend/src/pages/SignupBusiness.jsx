import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const CATEGORIES = [
  'Restaurant/Cafe',
  'Cloud Kitchen',
  'Event/Concert',
  'D2C Brand',
  'App/SaaS',
  'Gym/Wellness',
  'Retail/Salon',
  'Real Estate',
  'EdTech',
  'Other',
];

const FOOD_CATEGORIES = ['Restaurant/Cafe', 'Cloud Kitchen'];

export default function SignupBusiness() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (token) navigate('/dashboard', { replace: true });
  }, [navigate]);

  const [form, setForm] = useState({
    businessName: '',
    businessCategory: '',
    city: '',
    phone: '',
    email: '',
    password: '',
    verificationValue: '',
    // optional
    websiteUrl: '',
    socialPlatform: '',
    socialAccountLink: '',
    businessDescription: '',
  });

  const isFoodCategory = FOOD_CATEGORIES.includes(form.businessCategory);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // --- Frontend Validation ---
    if (!form.businessName.trim() || form.businessName.length < 2) {
      return setError('Business name must be at least 2 characters.');
    }
    if (!form.businessCategory) {
      return setError('Please select a business category.');
    }
    if (!form.city.trim()) {
      return setError('City is required.');
    }
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phoneRegex.test(form.phone.replace(/[\s-]/g, ''))) {
      return setError('Please enter a valid phone number (10-15 digits).');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return setError('Please enter a valid email address.');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    if (!form.verificationValue.trim()) {
      return setError(`Please provide your ${isFoodCategory ? 'FSSAI URL' : 'GST Number'}.`);
    }
    // --- End Validation ---

    setLoading(true);

    try {
      const payload = {
        businessName: form.businessName,
        businessCategory: form.businessCategory,
        city: form.city,
        phone: form.phone,
        email: form.email,
        password: form.password,
        verificationDocument: {
          type: isFoodCategory ? 'fssai' : 'gst',
          value: form.verificationValue,
        },
      };

      // Include optional fields if filled
      if (form.websiteUrl) payload.websiteUrl = form.websiteUrl;
      if (form.socialPlatform) payload.socialPlatform = form.socialPlatform;
      if (form.socialAccountLink) payload.socialAccountLink = form.socialAccountLink;
      if (form.businessDescription) payload.businessDescription = form.businessDescription;

      await api.post('/auth/signup/business', payload);
      setSuccess('Account created! Redirecting to login…');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.map((e) => e.msg).join(', ') ||
        'Something went wrong';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card" style={{ maxWidth: 560 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
          <h1>Business Sign Up</h1>
        </div>
        <p className="subtitle">List your brand and start discovering creators.</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          {/* Required */}
          <div className="form-group">
            <label>Business Name</label>
            <input name="businessName" value={form.businessName} onChange={handleChange} placeholder="Acme Inc." required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="businessCategory" value={form.businessCategory} onChange={handleChange} required>
                <option value="">Select…</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="Mumbai" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@business.com" required />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" required minLength={6} />
          </div>

          {/* Verification — conditional */}
          {form.businessCategory && (
            <div className="form-group">
              <label>
                {isFoodCategory ? 'FSSAI Certificate URL' : 'GST Number'}
              </label>
              <input
                name="verificationValue"
                value={form.verificationValue}
                onChange={handleChange}
                placeholder={isFoodCategory ? 'https://…certificate-link' : 'e.g. 22AAAAA0000A1Z5'}
                required
              />
            </div>
          )}

          {/* Optional */}
          <p className="section-label">Optional — fill now or later</p>

          <div className="form-group">
            <label>Website URL</label>
            <input name="websiteUrl" value={form.websiteUrl} onChange={handleChange} placeholder="https://yourbrand.com" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Social Platform</label>
              <input name="socialPlatform" value={form.socialPlatform} onChange={handleChange} placeholder="Instagram" />
            </div>
            <div className="form-group">
              <label>Account Link</label>
              <input name="socialAccountLink" value={form.socialAccountLink} onChange={handleChange} placeholder="https://instagram.com/…" />
            </div>
          </div>

          <div className="form-group">
            <label>Business Description</label>
            <textarea name="businessDescription" value={form.businessDescription} onChange={handleChange} placeholder="Tell influencers about your brand…" />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Create Account'}
          </button>
        </form>

        <p className="form-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
