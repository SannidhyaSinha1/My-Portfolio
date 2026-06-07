# Sannidhya Sinha — AI-Native Portfolio

A premium, AI-native personal portfolio where visitors **talk to an AI twin of Sannidhya** instead of reading a static resume. Built to feel like a modern startup product.

**Stack:** Vite + React (JavaScript) · Tailwind CSS · Framer Motion · lucide-react
*(No Next.js — uses the React you already know. Deploys to Vercel in one click.)*

---

## ✨ Features

- **"Talk to Sannidhya" AI Twin** — a client-side knowledge base that answers in first person, with streaming text, a typing indicator, suggested prompts, voice input (Web Speech API), and a new-chat reset. **Works with zero API keys.**
- **Premium dark UI** — glassmorphism, animated particle background, aurora gradients, smooth scroll-reveal animations.
- **Sections:** Hero + chat centerpiece, Journey timeline, Project case studies (expandable), Skills, Experience & Education, Achievements/Certifications, "Beyond the Code" personality, and a Contact form.
- **Responsive, SEO-ready, accessible**, respects `prefers-reduced-motion`.

---

## 🚀 Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

> Requires Node 18+.

---

## 📝 Editing your content

**Everything lives in one file:** `src/data/profile.js`
Update your bio, skills, projects, experience, education, achievements, journey and interests there — the whole site and the AI twin update automatically.

The AI twin's answers live in `src/lib/ai.js`. Each "intent" has `keywords` (what triggers it) and an `answer`. Add or edit intents to make the AI say exactly what you want.

**Profile photo:** drop a square image at `public/profile.jpg` and it appears in the hero automatically (falls back to your initials if missing).

**Resume:** replace `public/Sannidhya_Sinha_Resume.pdf` to update the download.

---

## 🤖 Optional: upgrade the chat to a real LLM (OpenAI + RAG)

The site ships with a fast, free, offline knowledge base. If you later want a real LLM:

1. Add a serverless function (e.g. `api/chat.js` on Vercel) that calls the OpenAI API.
2. Embed the content of `profile.js` into a vector store (Chroma/Pinecone) for RAG.
3. In `ChatInterface.jsx`, replace the `getAnswer(text)` call with a `fetch('/api/chat')` to your endpoint and stream the response.
   Keep `getAnswer` as the offline fallback.

This keeps the site working even without a key, and shows off the OpenAI / LangChain / RAG skills already on your resume.

---

## ☁️ Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import it on [vercel.com](https://vercel.com) — framework preset **Vite**, build command `npm run build`, output `dist`.
3. Deploy. Done.

(`vercel.json` is already included.)
