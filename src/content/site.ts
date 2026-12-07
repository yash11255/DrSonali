/**
 * ────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit everything here.
 *
 *  Items marked  [CONFIRM]  are placeholders that must be
 *  replaced or confirmed by Dr. Sonali Bhartwal before launch.
 *  No credentials, degrees or achievements have been invented.
 * ────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Dr. Sonali Bhartwal",
  descriptor: "Psychology & Wellbeing",
  location: "Gurgaon · India",
  url: "https://www.sonalibarthwal.com",

  contact: {
    email: "contact@sonalibarthwal.com",
    phone: "+91 88008 30088",
    whatsapp: "918800830088",
    whatsappMessage: "Hello, I would like to request a private consultation with Sonali.",
    address: "SHALBY Sanar International Hospitals, Golf Course Rd, DLF Phase 5, Sector 53, Gurugram 122011",
    map: "https://maps.app.goo.gl/34nPfAmDZGMMqJ3h9",
    hours: "Monday – Saturday · 10:00 – 19:00 IST",
  },

  social: {
    instagram: "https://instagram.com/sonalibarthwall",
    youtube: "https://www.youtube.com/@sonalibarthwal-psychologist",
  },
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "The Approach", href: "#approach" },
  { label: "Areas of Expertise", href: "#expertise" },
  { label: "Contact", href: "#contact" },
];

/**
 * Photography. Replace `src` with Dr. Sonali's own photographs
 * (drop files into /public/images and update the paths).
 * The portraits below are temporary editorial placeholders and
 * do NOT depict Dr. Sonali Bhartwal.
 */
export const images = {
  hero: { src: "/images/sonali-1.jpg", alt: "Sonali, Senior Psychologist, seated in her Gurugram practice" },
  approach: { src: "/images/sonali-3.jpg", alt: "Sonali at SHALBY Sanar International Hospitals, Gurugram" },
  approachDetail: { src: "/images/j-stress.jpg", alt: "A mindfulness note by the window" },
  philosophy: { src: "/images/philosophy-botanical.jpg", alt: "Monstera leaves beside a white chair" },
  about: { src: "/images/sonali-2.jpg", alt: "Portrait of Sonali, Senior Psychologist" },
  cta: { src: "/images/cta-texture.jpg", alt: "Hands resting in a moment of stillness" },
};

export const about = {
  headline: ["Beyond What", "Is Seen."],
  lead:
    "A Senior Psychologist and Licensed Rehabilitation Counsellor in Gurugram, Sonali works with Cognitive Behaviour Therapy to help people build healthier patterns of thinking and lasting emotional resilience.",
  biography:
    "Her path runs from a Bachelor's in Psychology at Gargi College, University of Delhi, and a Master's from Amity University, to a Diploma in Child Guidance and Counselling (NIPCCD) and a Certificate in CBT (IACBT). She is in the final year of her Ph.D. at Tantia University. Her approach is shaped by years of practice and mentorship under experienced clinicians.",
  stats: [
    { value: "12+", label: "Years of practice" },
    { value: "CBT", label: "Clinical focus" },
  ],
  details: [
    { label: "Education", value: "Ph.D. Scholar, Tantia University · M.A., Amity University · B.A., Gargi College (DU)" },
    { label: "Licensure", value: "Licensed Rehabilitation Counsellor" },
    { label: "Certifications", value: "Cognitive Behaviour Therapy (IACBT) · Child Guidance & Counselling (NIPCCD)" },
    { label: "Sessions", value: "60 minutes · In person in Gurugram or online" },
  ],
};

/** [CONFIRM] All categories and descriptions subject to confirmation of actual services. */
export const expertise = [
  { title: "Anxiety & Stress", tagline: "Find calm. Feel balanced.", copy: "Anxiety, panic, OCD, exam pressure, workplace stress and burnout.", image: "/images/e-anxiety.jpg" },
  { title: "Depression & Emotional Wellbeing", tagline: "Gentle care for heavy days.", copy: "Low mood, self-esteem, anger and emotional regulation. Postpartum support.", image: "/images/e-depression.jpg" },
  { title: "Relationship & Marriage", tagline: "Reconnect with understanding.", copy: "Pre-marital, marriage and divorce counselling. Communication and conflict.", image: "/images/e-relationship.jpg" },
  { title: "Trauma & Grief", tagline: "Healing at your own pace.", copy: "Trauma, PTSD, childhood trauma, abuse recovery, grief and loss.", image: "/images/e-trauma.jpg" },
  { title: "Teens & Life Transitions", tagline: "Support through every change.", copy: "Adolescent support, career change, relocation and personal growth.", image: "/images/e-teens.jpg" },
  { title: "Assessments & Workshops", tagline: "Gain deeper insights. Build lasting skills.", copy: "Psychological assessments, plus programmes for schools and corporate teams.", image: "/images/e-workshops.jpg" },
];

export const journal = [
  {
    category: "Self-Understanding",
    title: "The Power of Self-Awareness",
    excerpt: "On the quiet practice of noticing — and why it changes everything that follows.",
    read: "6 min read",
    image: "/images/j-self.jpg",
  },
  {
    category: "Balance",
    title: "Managing Stress in a Fast-Paced World",
    excerpt: "Reflections on pace, pressure and the space we can make for ourselves.",
    read: "8 min read",
    image: "/images/approach-interior.jpg",
  },
  {
    category: "Resilience",
    title: "Building Emotional Resilience",
    excerpt: "Resilience is not hardness. It is the capacity to bend, recover and return.",
    read: "5 min read",
    image: "/images/j-resilience.jpg",
  },
];

export const journey = [
  { n: "01", title: "Initial Enquiry", copy: "A confidential first conversation." },
  { n: "02", title: "Personalised Consultation", copy: "An opportunity to understand individual needs." },
  { n: "03", title: "Individualised Approach", copy: "A considered approach based on the person's circumstances." },
  { n: "04", title: "Continued Support", copy: "Ongoing support where appropriate." },
];

export const portraits = {
  clinic: { src: "/images/approach-interior.jpg", alt: "A calm, light-filled consultation space" },
  clinicAlt: { src: "/images/sonali-4.jpg", alt: "Sonali in the clinic corridor" },
  session: { src: "/images/sonali-4.jpg", alt: "Sonali at her Gurugram clinic" },
};

export const stats = [
  { value: "12+", label: "Years of clinical practice" },
  { value: "CBT", label: "Evidence-based focus" },
  { value: "60′", label: "Unhurried sessions" },
  { value: "1:1", label: "In person or online" },
];

/** Real review shown on sonalibarthwal.com (Practo). */
export const testimonial = {
  quote: "She makes you feel comfortable, and does that in a very friendly way.",
  name: "Akarsh Sharma",
  source: "Practo review",
};

export const marquee = [
  "Anxiety & Stress", "Depression", "Relationships", "Marriage", "Trauma & PTSD", "Teens", "Grief & Loss",
  "Life Transitions", "Assessments", "Workshops", "OCD", "Burnout", "Self-Esteem",
];

/** Instagram reels embedded on the site. Swap codes to feature different reels. */
export const instagram = {
  handle: "@sonalibarthwall",
  profile: "https://www.instagram.com/counsellingandsolutions/",
  /**
   * Cover image + title per reel. Put each reel's MP4 in /public/videos (reel-1.mp4 …)
   * and it autoplays muted inside its card. Clicking opens the full reel.
   */
  reels: [
    { code: "Dfuay8bTuO_", category: "Mental Health", title: "We Cannot Make Everyone Happy", poster: "/images/reels/reel-1.jpg", video: "/videos/reel-1.mp4" },
    { code: "Dd0pvB2z32h", category: "Survival", title: "You\u2019re Not Broken, You\u2019re Wired for Survival", poster: "/images/reels/reel-2.jpg", video: "/videos/reel-2.mp4" },
    { code: "DdneManzuba", category: "Self-Love", title: "It\u2019s Okay to Choose Yourself", poster: "/images/reels/reel-3.jpg", video: "/videos/reel-3.mp4" },
    { code: "DdYyQfUzQKu", category: "Psychology", title: "The Manipulation Trap", poster: "/images/reels/reel-4.jpg", video: "/videos/reel-4.mp4" },
  ],
};

/** "You don't have to manage it all" — the practice's own copy. Each block opens WhatsApp. */
export const reachOut = {
  intro:
    "And somehow, you\u2019re still expected to answer emails, make dinner, show up for your family, and go about your day. Our time together can be somewhere you don\u2019t have to pretend you\u2019re managing it all.",
  moments: [
    {
      title: "Life threw you something you never prepared for.",
      body: [
        "And somehow, you\u2019re still expected to answer emails, make dinner, show up for your family, and go about your day.",
        "Our time together can be somewhere you don\u2019t have to pretend you\u2019re managing it all.",
      ],
      cta: "Talk it through",
      message: "Hello Sonali, something difficult has happened and I\u2019d like to talk it through with you.",
    },
    {
      title: "Lying awake at night, replaying conversations.",
      body: [
        "Maybe you\u2019re lying awake at night replaying conversations, weighing your options, and wondering if you\u2019re making the right decisions.",
        "Therapy can give you somewhere to sort through all of those thoughts without having to carry them around all week.",
      ],
      cta: "Sort through your thoughts",
      message: "Hello Sonali, I\u2019ve been lying awake replaying things and weighing decisions. I\u2019d like to book a session.",
    },
    {
      title: "Feeling like a broken record.",
      body: [
        "Maybe you\u2019ve talked to your friends about what\u2019s going on so many times that you\u2019re starting to feel like a broken record.",
        "You want more than another pep talk or someone telling you what they think you should do.",
      ],
      cta: "Get more than a pep talk",
      message: "Hello Sonali, I\u2019ve talked to friends about what\u2019s going on, but I need more than a pep talk. I\u2019d like to book a session.",
    },
  ],
  closingMessage: "Hello Sonali, I\u2019d like to work through what\u2019s keeping me stuck. Could I book a consultation?",
};
