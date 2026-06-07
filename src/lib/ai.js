// ============================================================
//  AI Twin engine — a client-side knowledge base that answers
//  in first person AS Sannidhya. No API key, works offline.
//  (Optional OpenAI upgrade is documented in README.)
// ============================================================
import { profile, projects, skills, experience, education, achievements } from '../data/profile.js'

// Each intent: keywords to match + an answer (string or function).
const knowledge = [
  {
    id: 'about',
    keywords: ['about', 'who are you', 'yourself', 'tell me about', 'introduce', 'bio', 'background', 'summary'],
    answer:
      "Hey! I'm Sannidhya Sinha — a Computer Science undergrad at VIT Vellore (CGPA 8.74) who loves building things. " +
      "I work across the stack: backend with Django and FastAPI, frontend with React, and a lot of machine learning with Python. " +
      "I've done two internships, shipped a full-stack e-commerce store with real payments, and built an ML model that predicts loan approvals at ~88% accuracy. " +
      "I'm curious, competitive, and happiest when I'm turning an idea into something real. What would you like to dig into?",
  },
  {
    id: 'projects',
    keywords: ['project', 'built', 'build', 'portfolio', 'work', 'made', 'created', 'show me'],
    answer: () =>
      "I've shipped a couple I'm proud of:\n\n" +
      projects
        .map(
          (p) =>
            `• ${p.title} (${p.period}) — ${p.tagline} Built with ${p.tech.slice(0, 4).join(', ')}.`
        )
        .join('\n') +
      "\n\nMy favorite is the Loan Predictor — ask me about it, or scroll to the Projects section for the full case studies.",
  },
  {
    id: 'best-project',
    keywords: ['best project', 'favorite project', 'favourite project', 'proudest', 'loan', 'predictor', 'ml model', 'machine learning project'],
    answer:
      "My favorite is the Loan Predictor Model. The problem: loan-approval decisions are slow and inconsistent, and the data is messy. " +
      "I engineered a full preprocessing pipeline over 6,000+ records — imputation, one-hot encoding, feature creation — then compared Linear Regression, Random Forest and XGBoost. " +
      "XGBoost won with 88.46% test accuracy. The big lesson: clean preprocessing and feature engineering often matter more than the fancy model. " +
      "It's live on Streamlit and the code is on my GitHub if you want to poke at it.",
  },
  {
    id: 'solace',
    keywords: ['solace', 'ecommerce', 'e-commerce', 'commerce', 'store', 'razorpay', 'payment', 'shop'],
    answer:
      "Solace is a full-stack e-commerce platform I built. React + Redux on the front, Django REST on the back, with product and user data split across MySQL and MongoDB. " +
      "I added dynamic filtering, real-time inventory, Redux cart state for 3,000+ products, and integrated the Razorpay API with webhooks for secure, real-time payment confirmation. " +
      "The trickiest part was keeping cart, inventory and payment status perfectly in sync — money-touching code has no margin for error.",
  },
  {
    id: 'skills',
    keywords: ['skill', 'technolog', 'tech stack', 'stack', 'languages', 'tools', 'know', 'frameworks', 'proficient'],
    answer: () =>
      "Here's my toolkit:\n\n" +
      skills.map((s) => `• ${s.category}: ${s.items.join(', ')}`).join('\n') +
      "\n\nDay to day I lean on Python, React, Django and FastAPI the most — and I'm going deeper into the AI/ML side.",
  },
  {
    id: 'ai',
    keywords: ['why ai', 'interested in ai', 'artificial intelligence', 'why machine learning', 'love ai', 'passion'],
    answer:
      "AI pulls me in because it's where building software meets real intelligence. I love that a well-built model can find patterns a human would miss — " +
      "like my Loan Predictor spotting what actually drives approvals. Lately I'm fascinated by Generative and Agentic AI: RAG, LangChain, the OpenAI API. " +
      "This very chat is a small example — an AI twin that talks like me. I want to build AI-native products, not just bolt AI onto old ones.",
  },
  {
    id: 'goals',
    keywords: ['goal', 'future', 'aspiration', 'ambition', 'next', 'plan', 'where do you see', 'dream'],
    answer:
      "Short term: keep sharpening my DSA and full-stack skills, and go deeper into Agentic AI and RAG. " +
      "Medium term: intern at and contribute to teams shipping real AI products. " +
      "Long term: I want to build AI-native products end to end — own everything from the model to the interface. " +
      "I'm competitive and growth-oriented, so I'm always chasing the next harder problem.",
  },
  {
    id: 'journey',
    keywords: ['journey', 'coding journey', 'how did you start', 'story', 'began', 'started coding', 'get into'],
    answer:
      "It's been a steady climb. Strong academics early (94% in Class X), then I chose Computer Science and started B.Tech at VIT in 2024. " +
      "I dove into the CS core — DSA, OOP, DBMS — and then started building. 2025 was full-stack and data: my Solace store and a Data Analyst internship. " +
      "2026 took me into backend and ML: the Loan Predictor and a Backend Developer role at InAmigos Foundation. Each step has pushed me closer to building real AI products.",
  },
  {
    id: 'learning',
    keywords: ['currently learning', 'learning', 'studying', 'right now', 'these days', 'improving'],
    answer:
      "Right now I'm focused on four things: Data Structures & Algorithms (always sharpening), full-stack development, AI/ML, and data science. " +
      "On the AI side specifically I'm digging into RAG, LangChain and Agentic AI — building systems that can reason and act, not just answer.",
  },
  {
    id: 'hire',
    keywords: ['hire', 'why should', 'recruit', 'work with you', 'employ', 'why you', 'stand out', 'value'],
    answer:
      "Honestly? Because I build, and I ship. I've delivered across the stack — Django REST APIs in production, a full e-commerce store with real payments, " +
      "and ML models with measurable results (25% better data quality, 18% better accuracy, an 88% model). I learn fast, I'm comfortable from database to model to UI, " +
      "and I care about real metrics, not just demos. Give me a hard problem and I'll figure it out. Want my resume? There's a download button up top.",
  },
  {
    id: 'experience',
    keywords: ['experience', 'internship', 'intern', 'job', 'company', 'worked', 'inamigos', 'cognifyz', 'professional'],
    answer: () =>
      "Two internships so far:\n\n" +
      experience
        .map((e) => `• ${e.role} @ ${e.company} (${e.period}, ${e.mode}) — ${e.points[0]}`)
        .join('\n') +
      "\n\nThe Projects and Experience sections have the full details.",
  },
  {
    id: 'education',
    keywords: ['education', 'study', 'college', 'university', 'school', 'degree', 'vit', 'cgpa', 'gpa', 'academic'],
    answer: () =>
      "I'm a B.Tech Computer Science student at " +
      education[0].school +
      ` (${education[0].detail}, ${education[0].period}). ` +
      "Before that: Class XII at Shivam Convent (86.6%) and Class X at Trinity Global School (94%). Academics have always been a strength of mine.",
  },
  {
    id: 'interests',
    keywords: ['interest', 'hobby', 'hobbies', 'fun', 'beyond', 'outside', 'free time', 'f1', 'formula', 'barcelona', 'football', 'cricket', 'anime', 'invest', 'stock'],
    answer:
      "Beyond the code: I'm a huge Formula 1 fan (the strategy and engineering), a Barcelona FC supporter through thick and thin, and I love cricket. " +
      "I also analyze stocks and the market — I like thinking long term — and I'm a big anime fan for the storytelling. " +
      "These keep me competitive and curious, which honestly feeds back into how I build.",
  },
  {
    id: 'contact',
    keywords: ['contact', 'reach', 'email', 'connect', 'get in touch', 'linkedin', 'github', 'hire me', 'message'],
    answer: () =>
      "Let's connect! Email me at " +
      profile.email +
      `, find me on LinkedIn (${profile.links.linkedin}) or GitHub (${profile.links.github}). ` +
      "There's also a contact form at the bottom of the page.",
  },
  {
    id: 'achievements',
    keywords: ['achievement', 'certification', 'certificate', 'award', 'accomplishment', 'cert'],
    answer: () =>
      "A few highlights:\n\n" +
      achievements.map((a) => `• ${a.title} — ${a.issuer} (${a.date})`).join('\n'),
  },
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'greetings', 'whats up', "what's up"],
    answer:
      "Hey there! 👋 I'm Sannidhya's AI twin — trained on his real background, projects and skills. " +
      "Ask me anything: my projects, my stack, why I love AI, or why you should hire me.",
  },
  {
    id: 'thanks',
    keywords: ['thank', 'thanks', 'appreciate', 'cool', 'awesome', 'nice', 'great'],
    answer: "Glad that helped! Anything else you want to know about my work, skills, or goals?",
  },
]

const fallback =
  "Great question! I'm Sannidhya's AI twin, so I'm best at talking about my background, projects (Loan Predictor, Solace), " +
  "skills (Python, React, Django, FastAPI, ML), experience, education, goals, and interests. " +
  "Try asking 'What projects have you built?', 'Why should I hire you?', or 'What are you currently learning?'"

function score(query, kw) {
  const q = query.toLowerCase()
  let s = 0
  for (const k of kw) {
    if (q.includes(k)) s += k.length // longer matches weigh more
  }
  return s
}

export function getAnswer(query) {
  if (!query || !query.trim()) return fallback
  let best = null
  let bestScore = 0
  for (const item of knowledge) {
    const s = score(query, item.keywords)
    if (s > bestScore) {
      bestScore = s
      best = item
    }
  }
  if (!best || bestScore === 0) return fallback
  return typeof best.answer === 'function' ? best.answer() : best.answer
}

export const suggestedPrompts = [
  'Tell me about yourself',
  'What projects have you built?',
  'Show me your best project',
  'What technologies do you know?',
  'Why are you interested in AI?',
  'Why should I hire you?',
  'What are you currently learning?',
  'What are your future goals?',
]
