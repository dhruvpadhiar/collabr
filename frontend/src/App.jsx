import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Pages & Layout
import Landing from './pages/Landing';
import Login from './pages/Login';
import SignupBusiness from './pages/SignupBusiness';
import SignupInfluencer from './pages/SignupInfluencer';
import DashboardLayout from './layouts/DashboardLayout';

// Dashboard Routes
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';
import Profile from './pages/Profile';

// Influencer
import CampaignFeed from './pages/influencer/CampaignFeed';
import MyBids from './pages/influencer/MyBids';
import SubmitContent from './pages/influencer/SubmitContent';

// Business
import MyCampaigns from './pages/business/MyCampaigns';
import CreateCampaign from './pages/business/CreateCampaign';
import ReviewBids from './pages/business/ReviewBids';
import ContentApproval from './pages/business/ContentApproval';

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Auth Flow */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup/business" element={<SignupBusiness />} />
        <Route path="/signup/influencer" element={<SignupInfluencer />} />

        {/* Dashboard Flow */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          
          {/* Influencer Sub-pages */}
          <Route path="campaigns" element={<CampaignFeed />} />
          <Route path="bids" element={<MyBids />} />
          <Route path="submit-content" element={<SubmitContent />} />

          {/* Business Sub-pages */}
          <Route path="my-campaigns" element={<MyCampaigns />} />
          <Route path="create-campaign" element={<CreateCampaign />} />
          <Route path="review-bids" element={<ReviewBids />} />
          <Route path="content-approval" element={<ContentApproval />} />

          {/* Common */}
          <Route path="messages" element={<Messages />} />
          <Route path="profile" element={<Profile />} />
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}
