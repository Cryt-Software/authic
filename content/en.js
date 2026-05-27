// ─────────────────────────────────────────────────────────────────────────────
//  AUTHIC PITCH DECK — ENGLISH CONTENT
//  Edit only this file to update English text. Do not touch deck.html.
//  To add a new language: copy this file (e.g. fr.js), translate every string,
//  then open deck.html?lang=fr in a browser.
// ─────────────────────────────────────────────────────────────────────────────
window.CONTENT = {

  meta: {
    lang:     'en',
    dir:      'ltr',
    font:     'Inter',
    numerals: 'western',                  // 'western' | 'arabic'
    title:    'Authic — Irish Pubs Pitch Deck'
  },

  // ── Slide 1: Cover ──────────────────────────────────────────────────────────
  cover: {
    headline:       'Turn customer<br>engagement into<br>repeat revenue',
    sub:            'Your loyalty platform to increase visits,<br>spend, and customer retention',
    url:            'www.authic.io',
    appLabel:       'Customer App',
    appPts:         '800 pts',
    appChallenges:  '3 challenges active',
    appReward:      '🍺 Free Pint',
    appRewardSub:   'Reward available',
    appRedeem:      'Redeem',
    appChallenge:   '🏆 Check in 3 times this week → earn 200 pts'
  },

  // ── Slide 2: Problem ────────────────────────────────────────────────────────
  problem: {
    headline: "Most pubs don't have<br>a footfall problem —<br><strong>they have a regulars<br>problem</strong>",
    cards: [
      'No way to identify who your best customers are',
      "Customers come once and don't come back",
      "Spend per head isn't growing",
      'Revenue driven by weekends, not the full week',
      'No steady flow of Google reviews or word-of-mouth'
    ]
  },

  // ── Slide 3: What loyalty gets wrong ────────────────────────────────────────
  loyaltyWrong: {
    headline:   'What most loyalty programmes get wrong',
    sub:        'Traditional loyalty is often too transactional to drive real loyalty',
    tradTitle:  'Traditional loyalty',
    trad: [
      'Stamp cards and one-off discounts',
      'One-dimensional',
      'No progression or status',
      'No emotional connection to your pub',
      'Hard to tie to real business results'
    ],
    authicTitle: 'Authic Loyalty',
    authic: [
      'Behaviour-driven',
      'Gamified',
      'Measurable',
      'Brand-owned',
      'Built around retention &amp; engagement'
    ]
  },

  // ── Slide 4: The Authic Approach ────────────────────────────────────────────
  approach: {
    badge:    '▲ Authic',
    headline: 'The Authic<br>Approach',
    sub:      'A branded customer engagement and loyalty platform in your own app',
    checklist: [
      'Your own branded app',
      'Connected to the tools you use',
      'Rewards and challenges',
      'Tiers and memberships',
      'Gamification elements',
      'Features to drive engagement',
      'Analytics and reports'
    ],
    appLabel:  'Your Pub App',
    app1:      '🎯 Weekly Challenge',
    app1sub:   'Visit 4 times this week → Free round',
    app2:      '⭐ Gold Member',
    app2sub:   '1,240 pts · 2 rewards ready',
    app3:      '📍 Refer a Friend',
    app3sub:   'Get 500 pts when they check in'
  },

  // ── Slide 5: KPIs ───────────────────────────────────────────────────────────
  kpis: {
    headline: 'Built to improve the KPIs<br>that matter most',
    labels: [
      'Reviews & social engagement',
      'Visit frequency',
      'Customer retention',
      'Customer growth',
      'Spend per visit',
      'Incremental revenue',
      'Off-peak occupancy'
    ]
  },

  // ── Slide 6: Section — Challenges & Rewards ─────────────────────────────────
  secChallenges: {
    tag:      'Features built to boost KPIs',
    headline: 'Challenges and<br>Rewards'
  },

  // ── Slide 7: Challenges detail ──────────────────────────────────────────────
  challenges: {
    tag:      'Features built to boost KPIs',
    headline: 'Challenges',
    sub:      'Drive KPIs like revenue, referrals and repeat visits by rewarding customer actions',
    socialTitle:          'Social engagement',
    socialDesc:           'Grow your audience and boost your presence across social channels',
    referralsTitle:       'Referrals',
    referralsDesc:        'Expand your customer base through structured word-of-mouth programmes',
    referralsChipTitle:   'Your referral was successful!',
    referralsChipSub:     "You've earned 500 points through your referral",
    feedbackTitle:        'Customer feedback',
    feedbackDesc:         'Understand your customers through surveys',
    feedbackQ:            'How would you rate your overall experience?',
    reviewsTitle:         'Online reviews',
    reviewsDesc:          'Build trust and credibility by generating more customer reviews',
    txnTitle:             'Transaction-based',
    txnDesc:              'Drive revenue through challenges based on spend, visits, or events attended',
    txnChallengeTitle:    'May Challenge',
    txnChallengeDesc:     'Check in 3 more times by 31 May to earn an extra 100 points'
  },

  // ── Slide 8: Rewards ────────────────────────────────────────────────────────
  rewards: {
    tag:      'Features built to boost KPIs',
    headline: 'Rewards in your<br>programme',
    sub:      'Encourage customers to redeem points, turning loyalty into repeat visits and revenue',
    list: [
      'Free drinks or food',
      'Exclusive perks and priority booking',
      'Behind-the-bar experiences',
      'Event access and VIP nights',
      'Pub-specific branded rewards'
    ],
    imgPlaceholder: 'Add pub image here',
    imgHint:        'Unsplash: "pub pint pour" or "irish pub bar counter"',
    r1pts:   '⭐ 650 pts',
    r1text:  'Free pint of your choice',
    r2pts:   '⭐ 400 pts',
    r2text:  '10% off your next bill'
  },

  // ── Slide 9: Partner Rewards ────────────────────────────────────────────────
  partnerRewards: {
    tag:      'Features built to boost KPIs',
    headline: 'Partner rewards',
    sub:      'Let members redeem points without cutting into your margins, reducing your own reward costs',
    list: [
      'Curated partner offers tailored to your audience',
      'Deliver more value to your members',
      'Reduce your own reward costs'
    ],
    p1title: 'Local Taxi Partner',         p1desc: '10% off your next journey home',      p1url: 'localtaxi.ie',
    p2title: 'Local Hotel / B&B',          p2desc: '15% off weekend stays',               p2url: 'localhotel.ie',
    p3title: 'Local Takeaway Partner',      p3desc: 'Free delivery on your next order',    p3url: 'localtakeaway.ie',
    p4title: 'Local Events / Attractions',  p4desc: '20% off entry — valid Mon–Fri',       p4url: 'localattractions.ie'
  },

  // ── Slide 10: What's in it for you (Challenges) ─────────────────────────────
  challengeROI: {
    tag:      'Features built to boost KPIs',
    headline: "What's in it<br>for you",
    sub:      "Rewards and challenges guide your customers' behaviour to increase visits, spend, and engagement.",
    s1num: '30%',   s1label: 'More repeat visits',  s1desc: 'Rewarding customer behaviour leads to an average 30% increase in repeat visits.',
    s2num: '15%',   s2label: 'New customers',        s2desc: 'Referrals bring in new visitors, with 15% of members joining through referrals.',
    s3num: '100+',  s3label: 'More reviews',          s3desc: 'Generate 100+ additional Google reviews within 3 months through challenges.',
    s4num: '-40%',  s4label: 'Reduced costs',         s4desc: "With partner rewards, you don't have to give away your own margin, which reduces costs."
  },

  // ── Slide 11: Section — Tiers & Memberships ─────────────────────────────────
  secTiers: {
    tag:      'Features built to boost KPIs',
    headline: 'Tiers and<br>Memberships'
  },

  // ── Slide 12: Tiers ─────────────────────────────────────────────────────────
  tiers: {
    tag:      'Features built to boost KPIs',
    headline: 'Tiers',
    sub:      'Turn loyal customers into high-value regulars with clear progression and rewards',
    list: [
      'Create tiers based on KPIs',
      'Offer exclusive perks or benefits',
      'Unlock rewards for tiers only',
      'Add point multiplier'
    ]
  },

  // ── Slide 13: Free Memberships ──────────────────────────────────────────────
  freeMemberships: {
    tag:      'Features built to boost KPIs',
    headline: 'Free Memberships',
    sub:      'Give selected groups immediate access to rewards without relying on points or tiers.',
    list: [
      'Create custom groups for VIPs, locals, or staff',
      'Offer exclusive benefits',
      'Bypass points and tier requirements',
      'Reward your best customers on your terms'
    ],
    memberName:      "Marie O'Brien",
    memberPub:       'The Snug VIP',
    memberSince:     'Member since',
    memberSinceDate: '3 Nov 2024',
    memberAccess:    'VIP ACCESS',
    welcomeTitle:    'Welcome to The Snug VIP',
    welcomeSub:      'Your membership is active and ready to enjoy!',
    viewBenefits:    'View benefits'
  },

  // ── Slide 14: Paid Memberships ──────────────────────────────────────────────
  paidMemberships: {
    tag:      'Features built to boost KPIs',
    headline: 'Paid Memberships',
    sub:      'Turn your most loyal customers into recurring revenue',
    list: [
      'Create flexible monthly or yearly plans',
      'Offer exclusive benefits, rewards, and event access',
      'Managed within your app',
      'Payments handled with Stripe'
    ],
    plan1name: 'Starter',  plan1price: '€9.99',  plan1per: '/mo',
    plan1features: ['1 free pint per month', '10% off food Mon–Thu', 'Birthday round on us'],
    plan1btn: 'Subscribe',
    plan2name: 'Plus',     plan2price: '€19.99', plan2per: '/mo',
    plan2features: ['2 free drinks per month', 'Priority table booking', 'Quiz Night VIP table', '15% off food all week'],
    plan2btn: 'Subscribe',
    plan3name: 'Premium',  plan3price: '€34.99', plan3per: '/mo',
    plan3features: ['4 free drinks per month', 'Reserved table weekends', "Exclusive members' events", 'Quarterly tasting evening'],
    plan3btn: 'Subscribe'
  },

  // ── Slide 15: What's in it for you (Tiers) ──────────────────────────────────
  tiersROI: {
    tag:      'Features: Tiers & Memberships',
    headline: "What's in it<br>for you",
    sub:      'Use tiers and memberships to reward loyalty, increase engagement, and build lasting customer relationships.',
    c1title: 'Create long term loyalty',        c1desc: 'Keep customers coming back by rewarding consistency and giving them something to work towards.',
    c2title: 'Attract and retain key groups',   c2desc: 'Create exclusive access for VIPs, staff, partners, or local communities to make them feel valued.',
    c3title: 'Upsell with real value',          c3desc: 'Offer memberships that customers actually want, making upgrades a natural next step.',
    c4title: 'Generate recurring revenue',      c4desc: 'Turn loyalty into predictable monthly income through paid memberships.'
  },

  // ── Slide 16: Section — Gamification ────────────────────────────────────────
  secGamification: {
    headline: 'More Gamification &amp;<br>Engagement Features'
  },

  // ── Slide 17: Ecosystem (HTML id="slide-19") ────────────────────────────────
  ecosystem: {
    headline:    'The Authic Ecosystem',
    inputLabel:  'Input',
    inputs:      ['Bookings', 'On-site payments', 'Check-ins', 'Online challenges', 'Online purchases'],
    outputLabel: 'Output',
    outputs:     ['Customers', 'Social engagement', 'Reviews', 'Referrals', 'Customer analytics'],
    outLabel:    'OUTPUT',
    desktop:     '💻 Desktop',
    mobile:      '📱 Mobile'
  },

  // ── Slide 18: Section — Data (HTML id="slide-20") ───────────────────────────
  secData: {
    headline: 'Data &amp;<br>Optimisation'
  },

  // ── Slide 19: Customer Insight (HTML id="slide-21") ─────────────────────────
  insight: {
    tag:      'Data & Optimisation',
    headline: 'Not just loyalty, but<br>real customer insight',
    sub:      'Understand what drives engagement and revenue, and continuously improve your loyalty programme based on real data.',
    list: [
      'Active members',
      'Reward redemptions',
      'Challenge participation',
      'Tier progression',
      'Membership uptake',
      'Behaviour over time'
    ],
    stat1label: 'Transactions this month',
    stat2label: 'Avg visits / member',
    stat3label: 'Avg spend / member',
    refLabel:   'Grow with referrals',
    ptsLabel:   'Points issued'
  },

  // ── Slide 20: Case Studies (HTML id="slide-22") ─────────────────────────────
  caseStudies: {
    headline: 'Real results from real businesses',
    c1name: 'Your Pub Name Here',
    c1desc: 'An Irish pub in [Your Town] — replace with your first pub client\'s story once signed.',
    c1imgHint: 'Add pub photo',
    c1s1num: '+30%',    c1s1label: 'repeat visits among members',
    c1s2num: '100+',    c1s2label: 'new Google reviews',
    c2name: 'De Troubadour',
    c2desc: 'A grand café combining a restaurant, bar and terrace in Hardenberg, Netherlands.',
    c2period: 'Within 6 months of using Authic:',
    c2s1num: '1,639%',  c2s1label: 'new members',
    c2s2num: '100+',    c2s2label: 'new Google reviews',
    c3name: 'DNA Beauty',
    c3desc: 'A luxury salon group with four locations across the Netherlands.',
    c3period: 'Within 5 months of using Authic:',
    c3s1num: '83%',     c3s1label: 'repeat visits among members',
    c3s2num: '2,511',   c3s2label: 'new members'
  },

  // ── Slide 21: Testimonials (HTML id="slide-23") ─────────────────────────────
  testimonials: {
    headline:   'Hear it from our clients',
    trustpilot: 'See all reviews on Trustpilot ↗',
    t1text: '"I\'ve been using Authic for my business and I\'m really happy so far. The app is easy to use, well thought out, and has genuinely helped me grow my business."',
    t1name: 'Angela Toth',           t1role: 'Toth Nails, Bulgaria',
    t2text: '"The app fits perfectly with what we were looking for: stronger member engagement, better loyalty, and a clear overview, without making things complicated for our users."',
    t2name: 'Martijn van der Plas',  t2role: 'The Caya Padel',
    t3text: '"The on-hand support, quick turnarounds and constant improvements make Authic a go-to if you are looking for a nifty rewards programme for your business."',
    t3name: 'Ayden Rhodes',          t3role: 'Smashton Padel',
    t4text: '"Since we started working with Authic, we have seen customers return more and more often. Customers find the app easy to use and everything looks great."',
    t4name: 'Fabio Santarossa',      t4role: 'Racket City, Italy',
    t5text: '"We\'ve been live with our app for nearly a year now and we are very satisfied. The Authic team is always available, responds quickly, and is open to new ideas."',
    t5name: 'Olle Draijer',          t5role: 'Padel X',
    t6text: '"Their team was professional, responsive, and extremely knowledgeable. They delivered exactly what we needed — a sleek, reliable, and fully-branded app."',
    t6name: 'Tom Davis',             t6role: 'FitLab'
  },

  // ── Slide 22: Irish Pubs Vertical (HTML id="slide-24") ──────────────────────
  vertical: {
    tag:      'Irish Pubs & Bars',
    headline: 'Fill your quiet nights, grow<br>your regulars, and turn<br>footfall into loyalty',
    list: [
      'More Google reviews and social engagement',
      'Increase midweek and off-peak spend',
      'Build a community around your pub'
    ],
    s1num: '+30%',  s1label: 'more repeat visits',
    s2num: '15%',   s2label: 'members from referrals',
    s3num: '+25%',  s3label: 'increase in midweek revenue',
    imgPlaceholder: 'Add Irish pub image here',
    imgHint:        'Unsplash: "irish pub atmosphere interior"<br>or "pub evening busy crowd"'
  },

  // ── Slide 23: Closing (HTML id="slide-25") ──────────────────────────────────
  closing: {
    headline: 'Loyalty should not feel like a cost —<br><span style="color:#22C55E">it should behave like a growth engine</span>',
    sub:      'Authic gives pubs the tools to turn regulars into loyal advocates — in a branded app their customers actually want to use.'
  }

}; // end CONTENT
