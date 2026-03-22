import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import SignupBusiness from './pages/SignupBusiness';
import SignupInfluencer from './pages/SignupInfluencer';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup/business" element={<SignupBusiness />} />
      <Route path="/signup/influencer" element={<SignupInfluencer />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}
