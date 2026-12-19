// ─────────────────────────────────────────────────────────────────
// TURFZY LANDING PAGE – CENTRAL DATA STORE
// Audited plain-language copy, distinct vocabularies & two-track flows.
// ─────────────────────────────────────────────────────────────────

// ── External Application URLs ──────────────────────────────────
export const APP_URLS = {
  customerWeb: process.env.NEXT_PUBLIC_CUSTOMER_APP_URL || "https://turfzy-customer.vercel.app",
  ownerWeb: process.env.NEXT_PUBLIC_OWNER_APP_URL || "https://turfzy-partner.vercel.app",
} as const;

// ── Navigation ──────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Turfzy", href: "#why-turfzy" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
] as const;

// ── How It Works (Equal Depth: Players & Owners) ─────────────────
export const HOW_IT_WORKS = {
  players: [
    {
      step: "01",
      title: "Find Nearby Pitches",
      description:
        "Browse football, box cricket, and multisport turfs near you. Compare clear photos, pitch sizes, and reviews from players who actually played there.",
      icon: "MapPin",
    },
    {
      step: "02",
      title: "Pick Your Date & Time",
      description:
        "Check open time slots on our live venue calendar. Select a 60- or 90-minute slot without having to call or message the turf manager.",
      icon: "Calendar",
    },
    {
      step: "03",
      title: "Pay in Under 60 Seconds",
      description:
        "Confirm your game instantly using Google Pay, PhonePe, Paytm, cards, or net banking. You get an immediate booking confirmation and receipt.",
      icon: "CheckCircle2",
    },
    {
      step: "04",
      title: "Show Your Pass & Play",
      description:
        "Head to the ground, show your digital match pass on your phone at the entrance desk, and start playing right away.",
      icon: "Trophy",
    },
  ],
  owners: [
    {
      step: "01",
      title: "List Your Turf Facility",
      description:
        "Add your ground dimensions, photos, court rules, lighting details, and amenities. Our team reviews the details and puts your page live within 24 to 48 hours.",
      icon: "Store",
    },
    {
      step: "02",
      title: "Set Your Hours & Pricing",
      description:
        "Set custom hourly rates for morning, evening, and weekend slots. You can also block specific hours for pitch grooming or private tournaments.",
      icon: "Calendar",
    },
    {
      step: "03",
      title: "Check In Players on Arrival",
      description:
        "Scan incoming player passes using your phone camera on the Turfzy Owner dashboard to track arrivals and keep court transitions smooth during peak hours.",
      icon: "QrCode",
    },
    {
      step: "04",
      title: "Get Paid Directly to Your Bank",
      description:
        "Earnings are transferred directly into your registered bank account on a predictable weekly schedule, with a clear breakdown of every completed booking.",
      icon: "Wallet",
    },
  ],
} as const;

// ── Why Choose Turfzy (Differentiators & Trust Points) ───────────
export const WHY_CHOOSE = [
  {
    icon: "Zap",
    title: "Fast 60-Second Booking",
    description:
      "Pick your slot and pay right on your phone. No phone calls, no waiting for WhatsApp replies, and no double-booked pitches.",
  },
  {
    icon: "Clock",
    title: "Accurate Slot Schedule",
    description:
      "Our calendars update the second someone books, so you never travel to a ground only to find it already occupied.",
  },
  {
    icon: "ShieldCheck",
    title: "Inspected Pitch Quality",
    description:
      "We check every turf's grass condition, bounce, and evening lighting so you know the ground is in good shape before booking.",
  },
  {
    icon: "ScanLine",
    title: "Contactless Entry Pass",
    description:
      "Your phone holds your match ticket. Show it at the gate for quick entry without signing physical logbooks.",
  },
  {
    icon: "CreditCard",
    title: "All Major Payment Methods",
    description:
      "Pay with any UPI app, debit/credit cards, or net banking. Your card numbers are protected by the same security standards banks use.",
  },
  {
    icon: "RefreshCw",
    title: "Quick Cancellation Payouts",
    description:
      "If your plans change, cancel up to 2 hours before your slot starts. Your full payment is sent back to your original payment method within 24 hours.",
  },
  {
    icon: "Star",
    title: "Player-Tested Reviews",
    description:
      "Read honest feedback on turf conditions, ball bounce, lighting, and parking from fellow local sports enthusiasts.",
  },
  {
    icon: "XCircle",
    title: "No Added Convenience Markups",
    description:
      "What you see on the court price list is what you pay. We don't tack on surprise service fees at checkout.",
  },
] as const;

// ── Platform Capabilities: Grouped by Category ──────────────────
export const FEATURE_CLUSTERS_PLAYER = [
  {
    category: "Finding & Booking Pitches",
    tagline: "Find the right ground for your squad and reserve it in seconds.",
    items: [
      {
        icon: "Search",
        title: "Nearby Turf Finder",
        description: "Search for box cricket, 5-a-side football, and badminton courts within a set distance from you.",
      },
      {
        icon: "Activity",
        title: "Instant Availability Sync",
        description: "Calendars update the moment a slot is taken so you always see true openings.",
      },
      {
        icon: "Filter",
        title: "Smart Court Filters",
        description: "Sort grounds by sport, price per hour, evening floodlights, and court dimensions.",
      },
      {
        icon: "Heart",
        title: "Saved Home Grounds",
        description: "Save your favorite venues to rebook your regular weekend matches with one tap.",
      },
    ],
  },
  {
    category: "Match Day Experience",
    tagline: "Move smoothly from the parking area straight onto the playing surface.",
    items: [
      {
        icon: "QrCode",
        title: "Digital Gate Ticket",
        description: "Display your mobile check-in code at the front desk for quick access without paper slips.",
      },
      {
        icon: "Star",
        title: "Community Ground Ratings",
        description: "Read first-hand reports on grass softness, locker rooms, drinking water, and parking.",
      },
    ],
  },
  {
    category: "Payments & Money Security",
    tagline: "Protected transactions with clear, straightforward refund terms.",
    items: [
      {
        icon: "Lock",
        title: "Bank-Standard Checkout",
        description: "Encrypted payment gateway supporting UPI (GPay, PhonePe, Paytm), cards, and net banking.",
      },
      {
        icon: "Receipt",
        title: "Automatic Money-Back Tracking",
        description: "Track your refund status directly inside the app whenever you cancel an eligible booking.",
      },
    ],
  },
  {
    category: "Match Coordination & Alerts",
    tagline: "Keep your teammates updated and ensure everyone shows up on time.",
    items: [
      {
        icon: "History",
        title: "Past & Upcoming Matches",
        description: "Keep a full record of previous scorelines, dates played, and downloadable payment receipts.",
      },
      {
        icon: "BellRing",
        title: "Kick-Off Reminders",
        description: "Receive helpful WhatsApp and mobile push notifications ahead of your match time.",
      },
    ],
  },
] as const;

export const FEATURE_CLUSTERS_OWNER = [
  {
    category: "Venue & Court Management",
    tagline: "Showcase your grounds, court specifications, and amenities to thousands of local players.",
    items: [
      {
        icon: "Store",
        title: "Custom Facility Profile",
        description: "Display turf photos, pitch dimensions, grass specifications, parking availability, and ground rules.",
      },
      {
        icon: "LayoutGrid",
        title: "Multi-Court Control",
        description: "Manage multiple pitches, cricket nets, or indoor arenas from a single master dashboard.",
      },
      {
        icon: "Wrench",
        title: "Maintenance Scheduling",
        description: "Easily block out specific hours for grass brushing, floodlight maintenance, or private coaching clinics.",
      },
    ],
  },
  {
    category: "Calendar & Pricing Control",
    tagline: "Set flexible hourly rates and keep your courts occupied throughout the week.",
    items: [
      {
        icon: "CalendarDays",
        title: "Interactive Schedule Matrix",
        description: "View booked, open, and reserved slots across days and weeks at a single glance.",
      },
      {
        icon: "TrendingUp",
        title: "Peak & Off-Peak Rates",
        description: "Set separate pricing for weekday mornings, peak evening floodlight hours, and busy weekends.",
      },
    ],
  },
  {
    category: "Payouts & Financial Reporting",
    tagline: "Automated direct bank settlements with clear, transparent accounting.",
    items: [
      {
        icon: "Wallet",
        title: "Direct Bank Settlements",
        description: "Weekly automated payouts sent straight to your registered account with zero hidden deductions.",
      },
      {
        icon: "BarChart3",
        title: "Revenue & Occupancy Insights",
        description: "See your top-earning time slots, repeat customer numbers, and monthly earnings growth.",
      },
      {
        icon: "LayoutDashboard",
        title: "Unified Business Overview",
        description: "Access your dashboard on phone or computer to manage turf operations from anywhere.",
      },
    ],
  },
  {
    category: "Player Operations & Check-In",
    tagline: "Speed up player arrivals and manage customer relationships effortlessly.",
    items: [
      {
        icon: "Scan",
        title: "Phone Check-In Scanner",
        description: "Scan player digital tickets in seconds with your phone camera to prevent unauthorized court usage.",
      },
      {
        icon: "Users",
        title: "Team & Captain Records",
        description: "Keep contact details for regular team captains to invite them for upcoming local tournaments.",
      },
    ],
  },
] as const;

// ── Frequently Asked Questions (Full, Substantive Plain-Language Answers) ──
export const FAQS = [
  {
    question: "Is Turfzy free for players?",
    answer:
      "Yes, Turfzy is completely free for players to use. You can search nearby turfs, compare court amenities, check live open slots, and book your game without paying any platform membership fees or extra booking markups.",
  },
  {
    question: "How do I list my turf on Turfzy?",
    answer:
      "Click 'Become a Partner' or open the Turf Owner portal to register your ground. Enter your facility address, court dimensions, lighting setup, and photos—our ground verification team reviews your listing and activates it for local players within 24 to 48 hours.",
  },
  {
    question: "What payment methods are supported?",
    answer:
      "We support all major payment methods in India, including UPI (Google Pay, PhonePe, Paytm, BHIM), debit and credit cards (Visa, Mastercard, RuPay), net banking across all major banks, and popular digital wallets. All transactions are securely processed with no extra gateway surcharge.",
  },
  {
    question: "Can I cancel a booking and get a refund?",
    answer:
      "Yes. If you cancel your booking at least 2 hours before the match time, you receive an automatic 100% refund. The money is sent directly back to the original UPI ID or bank account you used to pay, usually arriving within 24 hours.",
  },
  {
    question: "How does the owner dashboard work?",
    answer:
      "The Turfzy Owner Dashboard is a simple tool you can open on any smartphone or computer. It lets you customize hourly slot prices, block courts for maintenance, scan player tickets at the gate, and track your weekly revenue payouts with clear earnings charts.",
  },
  {
    question: "Which cities is Turfzy available in?",
    answer:
      "Turfzy is currently live in [CONFIRM: Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Ahmedabad, Delhi-NCR, Kolkata, and 8+ expanding sports hubs]. You can search by your area or pin code in the search bar to find active venues in your neighborhood.",
  },
  {
    question: "Is my payment information secure?",
    answer:
      "Yes. All payment data is protected with 256-bit encryption using the same security protocols that major banks use. Turfzy never stores your card CVV, PIN, or banking passwords on our systems.",
  },
  {
    question: "Does Turfzy have a mobile app?",
    answer:
      "Yes. Turfzy is available for free download on Android via the Google Play Store, and our iOS app is [CONFIRM: currently in beta / launching soon on the Apple App Store]. You can also book pitches and manage venue slots directly from any mobile or desktop web browser.",
  },
] as const;

// ── Footer Links ─────────────────────────────────────────────────
export const FOOTER_LINKS = {
  product: [
    { label: "Find Turf", href: "/find-turf" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Why Turfzy", href: "#why-turfzy" },
    { label: "Features", href: "#features" },
    { label: "For Owners", href: "/for-owners" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Press Kit", href: "/press" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/policies/privacy-policy" },
    { label: "Terms of Service", href: "/policies/terms-and-conditions" },
    { label: "Refund Policy", href: "/policies/cancellation-and-refund" },
    { label: "Payments Policy", href: "/policies/payments-policy" },
    { label: "Community Guidelines", href: "/policies/community-guidelines" },
    { label: "Delete Account", href: "/delete-account" },
  ],
  support: [
    { label: "Help Center", href: "/help" },
    { label: "Contact Us", href: "#contact" },
    { label: "Owner Portal", href: "/for-owners" },
    { label: "Status Page", href: "/status" },
  ],
} as const;

// ── OWNER PAGE CONSTANTS ──────────────────────────────────────────

export const OWNER_PROBLEMS = [
  {
    icon: "PhoneCall",
    title: "Bookings via Calls & WhatsApp",
    description: "Endless phone calls and back-and-forth WhatsApp messages interrupt your day and lead to miscommunications.",
  },
  {
    icon: "CalendarX",
    title: "Manual Slot Checking",
    description: "Staff constantly flip through paper registers or memory to check open slots, wasting critical booking time.",
  },
  {
    icon: "AlertTriangle",
    title: "Risk of Double Bookings",
    description: "Simultaneous phone inquiries and walk-ins frequently lead to embarrassing double bookings on peak slots.",
  },
  {
    icon: "HelpCircle",
    title: "Repeated Availability Queries",
    description: "Dozens of customers ask 'Is 7 PM available today?' over and over again instead of viewing self-serve availability.",
  },
  {
    icon: "TrendingDown",
    title: "Hard to Track Revenue",
    description: "Scattershot cash payments and UPI transfers make monthly income auditing difficult and prone to missing records.",
  },
  {
    icon: "UserCheck",
    title: "Heavy Staff Dependence",
    description: "Daily operations grind to a halt when key management staff are unavailable or forget to log offline slots.",
  },
] as const;

export const OWNER_SOLUTIONS = [
  {
    icon: "Globe",
    title: "Online Bookings",
    description: "Let customers view available slots in real time and book directly from their phone anytime 24/7.",
    badge: "24/7 Access",
  },
  {
    icon: "CalendarDays",
    title: "Slot Management",
    description: "Manage availability, adjust peak/off-peak hourly pricing, and keep your full schedule organized effortlessly.",
    badge: "Complete Control",
  },
  {
    icon: "PhoneIncoming",
    title: "Offline Bookings",
    description: "Quickly record phone, WhatsApp, and walk-in bookings so online availability stays 100% accurate at all times.",
    badge: "Unified Calendar",
  },
  {
    icon: "ListOrdered",
    title: "Booking Management",
    description: "View and manage upcoming, ongoing, and completed bookings from one simple, intuitive dashboard.",
    badge: "Real-time Sync",
  },
  {
    icon: "BarChart3",
    title: "Revenue Insights",
    description: "Understand your court utilization rates, top-earning hours, and overall daily revenue from one clear view.",
    badge: "Financial Clarity",
  },
  {
    icon: "Users",
    title: "Customer Management",
    description: "Keep customer contact details, booking history, and regular team captain info organized automatically.",
    badge: "Customer CRM",
  },
  {
    icon: "Link2",
    title: "Digital Booking Link",
    description: "Give your venue a custom booking link that can be shared via WhatsApp, Instagram bio, Google Business, and website.",
    badge: "Direct Share",
  },
] as const;

export const OWNER_DASHBOARD_SHOWCASE = [
  {
    id: "bookings",
    title: "Today's Bookings",
    subtitle: "Real-time live queue of today's incoming matches and slots",
    metrics: [
      { label: "Today's Matches", value: "8 Slots", highlight: true },
      { label: "Next Game", value: "6:00 PM - 7:00 PM", highlight: false },
      { label: "Occupancy Rate", value: "85%", highlight: false },
    ],
  },
  {
    id: "slots",
    title: "Available Slots",
    subtitle: "Visual grid control to open, adjust pricing, or block hours",
    metrics: [
      { label: "Open Slots Today", value: "3 Slots", highlight: true },
      { label: "Peak Floodlight Rate", value: "₹1,200/hr", highlight: false },
      { label: "Maintenance Block", value: "2 PM - 3 PM", highlight: false },
    ],
  },
  {
    id: "revenue",
    title: "Revenue & Earnings",
    subtitle: "Comprehensive automated payout tracking and revenue analytics",
    metrics: [
      { label: "This Week Revenue", value: "₹42,800", highlight: true },
      { label: "Payout Status", value: "Processed", highlight: false },
      { label: "Top Time Slot", value: "7 PM - 9 PM", highlight: false },
    ],
  },
  {
    id: "customers",
    title: "Customer Information",
    subtitle: "Organized list of regular team captains and booking history",
    metrics: [
      { label: "Registered Captains", value: "142", highlight: true },
      { label: "Repeat Bookers", value: "64%", highlight: false },
      { label: "Avg Squad Size", value: "10 Players", highlight: false },
    ],
  },
] as const;

export const OWNER_HOW_IT_WORKS = [
  {
    step: "01",
    title: "Tell Us About Your Turf",
    description: "Submit your turf details, sports available, number of courts, pricing, and operating hours.",
    icon: "FileText",
  },
  {
    step: "02",
    title: "We Set Up Your Venue",
    description: "The Turfzy team helps configure your turf profile, photo gallery, custom rules, and booking schedule.",
    icon: "Settings",
  },
  {
    step: "03",
    title: "Go Live",
    description: "Get your dedicated Turfzy booking link and start accepting online bookings instantly.",
    icon: "Rocket",
  },
] as const;

export const FOUNDING_PARTNER_BENEFITS = [
  {
    title: "Assisted Onboarding",
    description: "Dedicated account manager guides you through setup and training.",
  },
  {
    title: "Turf Profile Setup",
    description: "Professional venue page creation with customized photos and amenities list.",
  },
  {
    title: "Direct Launch Support",
    description: "1-on-1 assistance during your first week to ensure smooth operation.",
  },
  {
    title: "Early Access",
    description: "Be the first to get new Turfzy features and owner dashboard enhancements.",
  },
  {
    title: "Introductory Launch Benefits",
    description: "Special launch support terms discussed directly during your venue onboarding.",
  },
] as const;

export const OWNER_FAQS = [
  {
    question: "How much does Turfzy cost for turf owners?",
    answer: "Our team will discuss the launch plan and introductory options with you during onboarding based on your facility size and requirements. We focus on transparent terms with zero hidden fees.",
  },
  {
    question: "How do I list my turf?",
    answer: "Simply submit the partner request form on this page with your venue details. The Turfzy team will reach out to schedule a quick demo and help configure your turf listing.",
  },
  {
    question: "How long does onboarding take?",
    answer: "Onboarding is fast and straightforward. Once we receive your turf details and photos, our team can have your venue configured and live on Turfzy within 24 to 48 hours.",
  },
  {
    question: "Can I manage offline bookings?",
    answer: "Yes! You can manually log phone calls, WhatsApp bookings, and walk-in players directly into your owner dashboard so your online availability updates in real time and double bookings are prevented.",
  },
  {
    question: "How do customers book my turf?",
    answer: "Customers can find your turf on the Turfzy platform or open your dedicated digital booking link shared via WhatsApp, Instagram, or Google. They pick an open slot and pay securely online.",
  },
  {
    question: "How do I receive booking payments?",
    answer: "Online customer payments are securely processed and deposited into your registered bank account on a predictable schedule with a detailed statement for every booking.",
  },
  {
    question: "Can I update my availability and pricing?",
    answer: "Yes, you have total control from your owner dashboard. You can modify hourly rates, adjust peak floodlight pricing, or block out slots for ground maintenance whenever needed.",
  },
  {
    question: "Do I need technical knowledge?",
    answer: "Not at all. Turfzy is built to be simple, clear, and easy to use on any smartphone, tablet, or desktop without requiring technical skills.",
  },
] as const;

