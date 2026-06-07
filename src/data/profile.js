// ============================================================
//  SINGLE SOURCE OF TRUTH — all data is real, from Sannidhya's resume.
//  Edit here and the whole site + AI Twin update automatically.
// ============================================================

export const profile = {
  name: 'Sannidhya Sinha',
  firstName: 'Sannidhya',
  title: 'Computer Science Engineer | Full Stack Developer | AI Enthusiast',
  tagline: 'Building software, exploring AI, and turning ideas into products.',
  summary:
    'Computer Science undergraduate (CGPA 8.74) with experience in backend development, machine learning, and full-stack applications. Skilled in Python, C++, Django, React, and data-driven problem solving.',
  location: 'Vellore, Tamil Nadu, India',
  email: 'sannidhyasinha.dev@gmail.com',
  phone: '+91 99055 32379',
  links: {
    linkedin: 'https://www.linkedin.com/in/sannidhya-sinha-a19a56309',
    github: 'https://github.com/SannidhyaSinha1',
    email: 'mailto:sannidhyasinha.dev@gmail.com',
    resume: '/Sannidhya_Sinha_Resume.pdf',
  },
}

export const education = [
  {
    school: 'Vellore Institute of Technology',
    place: 'Vellore, Tamil Nadu',
    degree: 'B.Tech, Computer Science & Engineering',
    detail: 'CGPA 8.74 (till 4th semester)',
    period: 'Jul 2024 – May 2028',
    highlight: true,
  },
  {
    school: 'Shivam Convent',
    place: 'Patna, Bihar',
    degree: 'AISSCE (Class XII)',
    detail: '86.6%',
    period: 'Apr 2022 – May 2023',
  },
  {
    school: 'Trinity Global School',
    place: 'Patna, Bihar',
    degree: 'AISSE (Class X)',
    detail: '94%',
    period: 'Apr 2020 – Aug 2021',
  },
]

export const skills = [
  {
    category: 'Languages',
    icon: 'Code2',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'SQL (MySQL)', 'HTML/CSS'],
  },
  {
    category: 'Libraries & Frameworks',
    icon: 'Boxes',
    items: ['Django', 'FastAPI', 'React', 'Redux', 'pandas', 'NumPy', 'Matplotlib'],
  },
  {
    category: 'AI / ML',
    icon: 'BrainCircuit',
    items: [
      'Scikit-learn',
      'XGBoost',
      'LangChain',
      'OpenAI API',
      'RAG',
      'Hugging Face',
      'Generative AI',
      'Agentic AI',
    ],
  },
  {
    category: 'Databases & CS Core',
    icon: 'Database',
    items: ['MySQL', 'MongoDB', 'DBMS', 'DSA', 'OOP', 'Operating Systems', 'Computer Networks'],
  },
]

export const experience = [
  {
    role: 'Back End Developer Intern',
    company: 'InAmigos Foundation (IAF)',
    mode: 'Remote',
    period: 'May 2026 – Jun 2026',
    stack: ['Django REST', 'Python', 'pandas', 'NumPy'],
    points: [
      'Developed and maintained 5+ Django REST APIs, streamlining storage, retrieval and management of donor and campaign data.',
      'Managed and analyzed 5,000+ donor and donation records, ensuring data integrity for data-driven fundraising.',
      'Applied pandas, NumPy and statistical analysis on 5,000+ records to surface contribution trends and actionable insights.',
    ],
  },
  {
    role: 'Data Analyst Intern',
    company: 'Cognifyz Technologies',
    mode: 'Remote',
    period: 'Jun 2025 – Jul 2025',
    stack: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
    points: [
      'Cleaned and organized 10,000+ records using Python (pandas, NumPy), improving data quality by 25% for downstream models.',
      'Performed EDA and built 8+ visualizations with Matplotlib/Seaborn to identify key trends and patterns.',
      'Developed and evaluated 3 ML models with Scikit-learn, improving prediction accuracy by 18% on test data.',
    ],
  },
]

export const projects = [
  {
    title: 'Loan Predictor Model',
    period: 'Jan 2026',
    tagline: 'ML pipeline that predicts loan approval with 88.46% accuracy.',
    problem:
      'Loan approval decisions are slow and inconsistent. The goal was to predict approval reliably from applicant data while handling messy, incomplete records.',
    solution:
      'Engineered a full preprocessing pipeline (imputation, one-hot encoding, feature creation) over 6,000+ records, then trained and compared three algorithms to pick the strongest performer.',
    tech: ['Python', 'pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Streamlit'],
    challenges:
      'Handling missing values and categorical noise without leaking information, and tuning XGBoost to avoid overfitting on a modest dataset.',
    learnings:
      'Feature engineering and clean preprocessing often matter more than model choice — and XGBoost rewarded the careful prep with the best test accuracy.',
    metrics: [
      { label: 'Accuracy', value: '88.46%' },
      { label: 'Records', value: '6,000+' },
      { label: 'Models compared', value: '3' },
    ],
    github: 'https://github.com/SannidhyaSinha1/Loan-Predictor-Model',
    demo: 'https://loan-predictor-model-el65w73vrz4kfkejpnsvs7.streamlit.app/',
    accent: 'from-emerald-400/30 to-cyan-400/20',
    featured: true,
  },
  {
    title: 'Solace E-Commerce',
    period: 'Jun 2025',
    tagline: 'Full-stack store with real payments and 3,000+ products.',
    problem:
      'Build a production-style e-commerce experience with reliable inventory, cart state, and secure online payments.',
    solution:
      'Built a responsive React + Redux frontend backed by Django REST, persisting product and user data across MySQL and MongoDB, with Razorpay integrated for payments.',
    tech: ['React', 'Redux', 'Django REST', 'MySQL', 'MongoDB', 'Razorpay API'],
    challenges:
      'Keeping cart state, real-time inventory, and payment status in sync — and wiring Razorpay webhooks for accurate, real-time order confirmation.',
    learnings:
      'How to architect a multi-database full-stack app and handle the tricky, money-touching edge cases of payment webhooks.',
    metrics: [
      { label: 'Products', value: '3,000+' },
      { label: 'User interaction', value: '+20%' },
      { label: 'Payment accuracy', value: '+15%' },
    ],
    github: 'https://github.com/SannidhyaSinha1',
    demo: null,
    accent: 'from-violet-400/30 to-fuchsia-400/20',
    featured: true,
  },
]

export const achievements = [
  {
    type: 'Certification',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn',
    date: 'May 2025',
    icon: 'Sparkles',
  },
  {
    type: 'Certification',
    title: 'Career Essentials in Data Analysis',
    issuer: 'Microsoft & LinkedIn',
    date: 'Jun 2025',
    icon: 'BarChart3',
  },
  {
    type: 'Academic',
    title: 'CGPA 8.74 at VIT Vellore',
    issuer: 'Top academic standing (till 4th sem)',
    date: '2024 – present',
    icon: 'GraduationCap',
  },
  {
    type: 'Academic',
    title: '94% in Class X (AISSE)',
    issuer: 'Trinity Global School',
    date: '2021',
    icon: 'Award',
  },
]

// Timeline / journey
export const journey = [
  {
    year: '2021',
    title: 'Strong academic foundation',
    body: 'Finished Class X with 94% — early signs of a competitive, growth-oriented mindset.',
  },
  {
    year: '2023',
    title: 'Chose Computer Science',
    body: 'Completed Class XII (86.6%) and committed to engineering and software.',
  },
  {
    year: '2024',
    title: 'Started B.Tech at VIT Vellore',
    body: 'Began Computer Science & Engineering, diving into DSA, OOP, DBMS and core CS.',
  },
  {
    year: '2025',
    title: 'Into data & full-stack',
    body: 'Data Analyst intern at Cognifyz, shipped Solace — a full-stack store with real Razorpay payments. Earned Microsoft × LinkedIn certs in GenAI and Data Analysis.',
  },
  {
    year: '2026',
    title: 'Backend + Machine Learning',
    body: 'Built the Loan Predictor (88.46% accuracy), then joined InAmigos Foundation as a Backend Developer intern building Django REST APIs.',
  },
  {
    year: 'Next',
    title: 'Building AI products',
    body: 'Going deeper into Agentic AI, RAG and LangChain — aiming to build AI-native products end to end.',
    future: true,
  },
]

export const interests = [
  { emoji: '🏎️', label: 'Formula 1', note: 'Race-day strategy and the engineering arms race.' },
  { emoji: '⚽', label: 'Barcelona FC', note: 'Culé through the highs and lows — més que un club.' },
  { emoji: '🏏', label: 'Cricket', note: 'Player and student of the game.' },
  { emoji: '📈', label: 'Investing', note: 'Stock market analysis and long-term thinking.' },
  { emoji: '🎌', label: 'Anime', note: 'Storytelling, world-building and great character arcs.' },
]

export const stats = [
  { value: '8.74', label: 'CGPA at VIT' },
  { value: '2', label: 'Internships' },
  { value: '15K+', label: 'Records analyzed' },
  { value: '88%', label: 'Model accuracy' },
]
