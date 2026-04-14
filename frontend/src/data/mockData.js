export const MOCK_CAMPAIGNS = [
  {
    id: 'c1',
    brandName: 'The Brew Room',
    brandRating: 4.8,
    isVerified: true,
    city: 'Pune',
    isBarterOnly: false,
    budgetMin: 5000,
    budgetMax: 15000,
    daysLeft: 2,
    title: 'Cafe Menu Launch: Reals & Stories',
    description: 'We are launching our new summer menu. Looking for food vloggers to visit, taste, and share authentic reviews on Reels and Stories. High production quality required.',
    tags: ['Food', 'Lifestyle', 'Pune'],
  },
  {
    id: 'c2',
    brandName: 'Glow Up Skincare',
    brandRating: 4.5,
    isVerified: true,
    city: 'Mumbai',
    isBarterOnly: true,
    budgetMin: 0,
    budgetMax: 0,
    daysLeft: 7,
    title: 'Vitamin C Serum Campaign',
    description: 'Looking for beauty creators to try out our new Vitamin C serum for 7 days and post an honest review. Product will be shipped directly to you.',
    tags: ['Beauty', 'Skincare'],
  },
  {
    id: 'c3',
    brandName: 'FitLife Gyms',
    brandRating: 4.2,
    isVerified: false,
    city: 'Delhi',
    isBarterOnly: false,
    budgetMin: 10000,
    budgetMax: 25000,
    daysLeft: 14,
    title: '30-Day Fitness Challenge',
    description: 'Join our fitness challenge! We need fitness influencers to document their journey at our Delhi branch over 30 days. Includes free membership for a year.',
    tags: ['Fitness', 'Health'],
  }
];

export const MOCK_BIDS = [
  {
    id: 'b1',
    campaignId: 'c1',
    influencerName: 'Aryan Sharma',
    isVerified: true,
    followers: '45K',
    rating: 4.9,
    nicheTags: ['Food', 'Lifestyle'],
    amount: 12000,
    isRecommended: true,
    message: 'I have a highly engaged foodie audience in Pune. Done similar campaigns for 5 cafes recently. Check my portfolio links!',
    status: 'pending'
  },
  {
    id: 'b2',
    campaignId: 'c1',
    influencerName: 'Priya Desai',
    isVerified: false,
    followers: '15K',
    rating: 4.5,
    nicheTags: ['Food', 'Travel'],
    amount: 6000,
    isRecommended: false,
    message: 'Would love to visit The Brew Room! I specialise in aesthetic cafe reels.',
    status: 'pending'
  }
];

export const MOCK_MESSAGES = [
  {
    id: 'm1',
    sender: 'The Brew Room',
    content: 'Hi! We loved your profile. Could you share some insights on your audience demographics before we accept the bid?',
    timestamp: '10:30 AM',
    isMine: false,
  },
  {
    id: 'm2',
    sender: 'You',
    content: 'Sure! 70% of my audience is based in Pune, mostly aged 18-24. High engagement on aesthetic cafe content.',
    timestamp: '10:35 AM',
    isMine: true,
  }
];
