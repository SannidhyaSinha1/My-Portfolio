import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, Sparkles, User, RotateCcw, Square } from 'lucide-react'
import { getAnswer, suggestedPrompts } from '../lib/ai.js'
import { profile } from '../data/profile.js'

function Avatar() {
  return (
    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-cyan text-sm font-bold text-white shadow-lg shadow-accent/30">
      S
      <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink-900 bg-emerald-400" />
    </div>
  )
}

function TypingBubble() {
  return (
    <div className="flex items-end gap-2.5">
      <Avatar />
      <div className="glass flex items-center gap-1.5 rounded-2xl rounded-bl-md px-4 py-3">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  )
}

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: `Hey! I'm ${profile.firstName}'s AI twin — trained on his real projects, skills and story. Ask me anything. 👇`,
      done: true,
    },
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [listening, setListening] = useState(false)
  const scrollRef = useRef(null)
  const streamTimer = useRef(null)
  const recognitionRef = useRef(null)

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, thinking, scrollToBottom])

  // Stream the AI answer character-by-character
  const streamAnswer = useCallback((fullText) => {
    setMessages((m) => [...m, { role: 'ai', text: '', done: false }])
    let i = 0
    const step = () => {
      i += Math.max(1, Math.round(fullText.length / 220)) + 1
      const slice = fullText.slice(0, i)
      setMessages((m) => {
        const copy = [...m]
        copy[copy.length - 1] = { role: 'ai', text: slice, done: i >= fullText.length }
        return copy
      })
      if (i < fullText.length) {
        streamTimer.current = setTimeout(step, 14)
      }
    }
    step()
  }, [])

  const send = useCallback(
    (raw) => {
      const text = (raw ?? input).trim()
      if (!text || thinking) return
      setMessages((m) => [...m, { role: 'user', text, done: true }])
      setInput('')
      setThinking(true)
      const answer = getAnswer(text)
      const delay = 500 + Math.random() * 500
      setTimeout(() => {
        setThinking(false)
        streamAnswer(answer)
      }, delay)
    },
    [input, thinking, streamAnswer]
  )

  const stopStream = () => {
    if (streamTimer.current) clearTimeout(streamTimer.current)
    setMessages((m) => {
      const copy = [...m]
      const last = copy[copy.length - 1]
      if (last && last.role === 'ai') copy[copy.length - 1] = { ...last, done: true }
      return copy
    })
  }

  const reset = () => {
    stopStream()
    setThinking(false)
    setMessages([
      {
        role: 'ai',
        text: `Fresh start. Ask me anything about ${profile.firstName} — projects, skills, goals, you name it.`,
        done: true,
      },
    ])
  }

  // Voice input via Web Speech API
  const toggleVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      alert('Voice input is not supported in this browser. Try Chrome.')
      return
    }
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }
    const rec = new SR()
    rec.lang = 'en-US'
    rec.interimResults = false
    rec.maxAlternatives = 1
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript
      setInput(transcript)
      setListening(false)
      setTimeout(() => send(transcript), 200)
    }
    rec.onerror = () => setListening(false)
    rec.onend = () => setListening(false)
    recognitionRef.current = rec
    rec.start()
    setListening(true)
  }

  const streaming = messages.length > 0 && !messages[messages.length - 1].done && messages[messages.length - 1].role === 'ai'

  return (
    <div className="glass-strong glow-ring relative mx-auto flex h-[560px] w-full max-w-2xl flex-col overflow-hidden rounded-3xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <Avatar />
          <div>
            <p className="text-sm font-semibold text-white">{profile.firstName}'s AI Twin</p>
            <p className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
              Online · ask me anything
            </p>
          </div>
        </div>
        <button
          onClick={reset}
          className="rounded-full p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          title="New chat"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5">
        <AnimatePresence initial={false}>
          {messages.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex items-end gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {m.role === 'ai' ? (
                <Avatar />
              ) : (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-300">
                  <User size={16} />
                </div>
              )}
              <div
                className={`max-w-[78%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'rounded-br-md bg-gradient-to-br from-accent to-accent-violet text-white'
                    : 'glass rounded-bl-md text-slate-200'
                }`}
              >
                {m.text}
                {!m.done && m.role === 'ai' && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-accent-cyan" />
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {thinking && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <TypingBubble />
          </motion.div>
        )}
      </div>

      {/* Suggested prompts */}
      {messages.length <= 1 && !thinking && (
        <div className="flex flex-wrap gap-2 px-4 pb-3 sm:px-5">
          {suggestedPrompts.slice(0, 5).map((p) => (
            <button
              key={p}
              onClick={() => send(p)}
              className="chip transition hover:border-accent/50 hover:bg-accent/10 hover:text-white"
            >
              <Sparkles size={12} className="text-accent-cyan" />
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="border-t border-white/10 p-3 sm:p-4">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 focus-within:border-accent/50">
          <button
            onClick={toggleVoice}
            className={`rounded-full p-2.5 transition ${
              listening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
            title="Voice input"
          >
            <Mic size={18} />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder={listening ? 'Listening…' : 'Ask me anything…'}
            className="flex-1 bg-transparent px-1 text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          {streaming ? (
            <button onClick={stopStream} className="rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20" title="Stop">
              <Square size={16} />
            </button>
          ) : (
            <button
              onClick={() => send()}
              disabled={!input.trim()}
              className="rounded-full bg-gradient-to-r from-accent to-accent-violet p-2.5 text-white shadow-lg shadow-accent/30 transition hover:shadow-accent/50 disabled:opacity-40 disabled:shadow-none"
              title="Send"
            >
              <Send size={16} />
            </button>
          )}
        </div>
        <p className="mt-2 text-center text-[11px] text-slate-500">
          AI twin trained on Sannidhya's real resume · responses are pre-curated
        </p>
      </div>
    </div>
  )
}
