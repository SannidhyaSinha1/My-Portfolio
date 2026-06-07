import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mic, ArrowLeft, RotateCcw, Square, User, Sparkles } from 'lucide-react'
import { getAnswer, suggestedPrompts } from '../lib/ai.js'
import { profile } from '../data/profile.js'

function Avatar({ size = 36 }) {
  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-cyan font-bold text-white shadow-lg shadow-accent/30"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      S
      <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[color:var(--bg)] bg-emerald-400" />
    </div>
  )
}

export default function ChatExperience({ open, onClose, initialQuery }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [listening, setListening] = useState(false)
  const scrollRef = useRef(null)
  const streamTimer = useRef(null)
  const recognitionRef = useRef(null)
  const seeded = useRef(false)

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, thinking, scrollToBottom])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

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
      if (i < fullText.length) streamTimer.current = setTimeout(step, 14)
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
      setTimeout(() => {
        setThinking(false)
        streamAnswer(answer)
      }, 450 + Math.random() * 450)
    },
    [input, thinking, streamAnswer]
  )

  useEffect(() => {
    if (open && initialQuery && !seeded.current) {
      seeded.current = true
      setMessages([])
      setTimeout(() => send(initialQuery), 250)
    }
    if (!open) {
      seeded.current = false
      setMessages([])
      setThinking(false)
      if (streamTimer.current) clearTimeout(streamTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialQuery])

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
    setMessages([])
  }

  const toggleVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      alert('Voice input needs a Chromium browser (Chrome/Edge).')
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
    rec.onresult = (e) => {
      const t = e.results[0][0].transcript
      setInput(t)
      setListening(false)
      setTimeout(() => send(t), 200)
    }
    rec.onerror = () => setListening(false)
    rec.onend = () => setListening(false)
    recognitionRef.current = rec
    rec.start()
    setListening(true)
  }

  const streaming =
    messages.length > 0 && !messages[messages.length - 1].done && messages[messages.length - 1].role === 'ai'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-[70] flex flex-col backdrop-blur-xl"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px]" />

          {/* header */}
          <div className="relative z-10 flex items-center justify-between border-b hairline px-4 py-3 sm:px-6">
            <button onClick={onClose} className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-sm t-soft transition hover:-translate-y-0.5">
              <ArrowLeft size={16} /> Back
            </button>
            <div className="flex items-center gap-2.5">
              <Avatar size={32} />
              <div className="text-left">
                <p className="text-sm font-semibold t-strong">{profile.firstName}'s AI Twin</p>
                <p className="flex items-center gap-1.5 text-xs text-emerald-500 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" /> Online
                </p>
              </div>
            </div>
            <button onClick={reset} className="rounded-full p-2.5 t-faint transition hover:t-strong" title="New chat">
              <RotateCcw size={16} />
            </button>
          </div>

          {/* messages */}
          <div ref={scrollRef} className="relative z-10 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <div className="mx-auto max-w-3xl space-y-5">
              <AnimatePresence initial={false}>
                {messages.map((m, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex items-end gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    {m.role === 'ai' ? (
                      <Avatar size={36} />
                    ) : (
                      <div className="glass flex h-9 w-9 shrink-0 items-center justify-center rounded-full t-soft">
                        <User size={16} />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                        m.role === 'user'
                          ? 'rounded-br-md bg-gradient-to-br from-accent to-accent-violet text-white'
                          : 'glass rounded-bl-md t-soft'
                      }`}
                    >
                      {m.text}
                      {!m.done && m.role === 'ai' && (
                        <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-accent" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {thinking && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-end gap-2.5">
                  <Avatar size={36} />
                  <div className="glass flex items-center gap-1.5 rounded-2xl rounded-bl-md px-4 py-3.5">
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                  </div>
                </motion.div>
              )}

              {messages.length === 0 && !thinking && (
                <div className="flex flex-wrap justify-center gap-2 pt-10">
                  {suggestedPrompts.map((p) => (
                    <button key={p} onClick={() => send(p)} className="chip transition hover:border-accent/50 hover:t-strong">
                      <Sparkles size={12} className="text-accent" /> {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* input */}
          <div className="relative z-10 border-t hairline p-3 sm:p-5">
            <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-full glass px-2 py-1.5 focus-within:border-accent/50">
              <button
                onClick={toggleVoice}
                className={`rounded-full p-2.5 transition ${
                  listening ? 'animate-pulse bg-red-500/20 text-red-500' : 't-faint hover:t-strong'
                }`}
                title="Voice input"
              >
                <Mic size={18} />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                autoFocus
                placeholder={listening ? 'Listening…' : 'Ask me anything…'}
                className="flex-1 bg-transparent px-1 text-[15px] t-strong placeholder:text-[color:var(--text-faint)] focus:outline-none"
              />
              {streaming ? (
                <button onClick={stopStream} className="glass rounded-full p-2.5 t-strong transition hover:-translate-y-0.5">
                  <Square size={16} />
                </button>
              ) : (
                <button
                  onClick={() => send()}
                  disabled={!input.trim()}
                  className="rounded-full bg-gradient-to-r from-accent to-accent-violet p-2.5 text-white shadow-lg shadow-accent/30 transition hover:shadow-accent/50 disabled:opacity-40 disabled:shadow-none"
                >
                  <Send size={16} />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
