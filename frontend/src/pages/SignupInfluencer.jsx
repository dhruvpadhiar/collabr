import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const NICHE_TAGS = [
  'Food', 'Travel', 'Beauty', 'Fashion', 'Fitness',
  'Tech', 'Gaming', 'Music', 'Lifestyle', 'Education',
];

const FOLLOWER_RANGES = [
  '1K - 5K', '5K - 10K', '10K - 25K', '25K - 50K',
  '50K - 100K', '100K - 250K', '250K - 500K', '500K - 1M', '1M+',
];

export default function SignupInfluencer() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('collabr_token');
    if (token) navigate('/dashboard', { replace: true });
  }, [navigate]);

  const [form, setForm] = useState({
    fullName: '',
    city: '',
    socialPlatform: '',
    socialAccountLink: '',
    youtubeLink: '',
    followerRange: '',
    baseRate: '',
    email: '',
    phone: '',
    password: '',
    // optional
    secondSocialHandle: '',
    portfolio1: '',
    portfolio2: '',
    portfolio3: '',
    shortBio: '',
  });

  const [selectedTags, setSelectedTags] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleTag = (tag) => {
    setSelectedTags((prev) => {
      if (prev.includes(tag)) return prev.filter((t) => t !== tag);
      if (prev.length >= 3) return prev; // max 3
      return [...prev, tag];
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (selectedTags.length === 0) {
      setError('Select at least one niche tag');
      return;
    }

    // --- Frontend Validation ---
    if (!form.fullName.trim() || form.fullName.length < 2) {
      return setError('Full name must be at least 2 characters.');
    }
    if (!form.city.trim()) {
      return setError('City is required.');
    }
    if (!form.socialPlatform.trim()) {
      return setError('Social platform is required.');
    }
    if (!/^https?:\/\/.+/.test(form.socialAccountLink)) {
      return setError('Social account link must be a valid URL.');
    }
    if (!form.followerRange) {
      return setError('Please select a follower range.');
    }
    if (form.baseRate === '' || Number(form.baseRate) < 0) {
      return setError('Base rate must be 0 or higher.');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return setError('Please enter a valid email address.');
    }
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phoneRegex.test(form.phone.replace(/[\s-]/g, ''))) {
      return setError('Please enter a valid phone number (10-15 digits).');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    // --- End Validation ---

    setLoading(true);

    try {
      const payload = {
        fullName: form.fullName,
        city: form.city,
        socialPlatform: form.socialPlatform,
        socialAccountLink: form.socialAccountLink,
        nicheTags: selectedTags,
        followerRange: form.followerRange,
        baseRate: Number(form.baseRate),
        email: form.email,
        phone: form.phone,
        password: form.password,
      };

      if (form.youtubeLink) payload.youtubeLink = form.youtubeLink;
      if (form.secondSocialHandle) payload.secondSocialHandle = form.secondSocialHandle;
      if (form.shortBio) payload.shortBio = form.shortBio;

      const portfolioLinks = [form.portfolio1, form.portfolio2, form.portfolio3].filter(Boolean);
      if (portfolioLinks.length) payload.portfolioLinks = portfolioLinks;

      await api.post('/auth/signup/influencer', payload);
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <h1>Influencer Sign Up</h1>
        </div>
        <p className="subtitle">Join and start landing paid collaborations.</p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Jane Doe" required />
            </div>
            <div className="form-group">
              <label>City</label>
              <input name="city" value={form.city} onChange={handleChange} placeholder="Delhi" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Social Platform</label>
              <input name="socialPlatform" value={form.socialPlatform} onChange={handleChange} placeholder="Instagram" required />
            </div>
            <div className="form-group">
              <label>Account Link</label>
              <input name="socialAccountLink" value={form.socialAccountLink} onChange={handleChange} placeholder="https://instagram.com/…" required />
            </div>
          </div>

          <div className="form-group">
            <label>YouTube Link (optional)</label>
            <input name="youtubeLink" value={form.youtubeLink} onChange={handleChange} placeholder="https://youtube.com/…" />
          </div>

          {/* Niche Tags */}
          <div className="form-group">
            <label>Niche Tags (pick 1–3)</label>
            <div className="tag-grid">
              {NICHE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className={`tag-chip ${selectedTags.includes(tag) ? 'active' : ''}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Follower Range</label>
              <select name="followerRange" value={form.followerRange} onChange={handleChange} required>
                <option value="">Select…</option>
                {FOLLOWER_RANGES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Base Rate (₹ / post)</label>
              <input name="baseRate" type="number" min="0" value={form.baseRate} onChange={handleChange} placeholder="0 = barter only" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" required minLength={6} />
          </div>

          {/* Optional */}
          <p className="section-label">Optional — fill now or later</p>

          <div className="form-group">
            <label>Second Social Handle</label>
            <input name="secondSocialHandle" value={form.secondSocialHandle} onChange={handleChange} placeholder="@handle or link" />
          </div>

          <div className="form-group">
            <label>Portfolio / Past Collab Links (up to 3)</label>
            <input name="portfolio1" value={form.portfolio1} onChange={handleChange} placeholder="https://…" style={{ marginBottom: 8 }} />
            <input name="portfolio2" value={form.portfolio2} onChange={handleChange} placeholder="https://…" style={{ marginBottom: 8 }} />
            <input name="portfolio3" value={form.portfolio3} onChange={handleChange} placeholder="https://…" />
          </div>

          <div className="form-group">
            <label>Short Bio</label>
            <textarea name="shortBio" value={form.shortBio} onChange={handleChange} placeholder="Tell brands about yourself…" maxLength={500} />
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
