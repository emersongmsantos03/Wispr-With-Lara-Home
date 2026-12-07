import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Paperclip } from 'lucide-react'
import laraLogo from '../assets/lara-logo.png'
import { LARA_AVATAR_URL, quickActions, type ChatMessage, type QuickAction } from '../data/mockData'
import MessageBubble from './MessageBubble'
import QuickActions from './QuickActions'
import TypingIndicator from './TypingIndicator'

type Props = {
  messages: ChatMessage[]
  isTyping: boolean
  onSend: (text: string, quickActionId?: string) => void
}

export default function ChatCard({ messages, isTyping, onSend }: Props) {
  const [draft, setDraft] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isTyping])

  function handleQuickAction(action: QuickAction) {
    onSend(action.label, action.id)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.trim()) return
    onSend(draft)
    setDraft('')
  }

  return (
    <section className="relative flex w-full flex-col rounded-[28px] border border-line bg-white p-5 shadow-[0_1px_2px_rgba(0,29,73,0.04),0_12px_40px_-24px_rgba(0,29,73,0.18)] sm:p-8">
      <div className="flex items-center gap-4 sm:gap-6">
        <img
          src={LARA_AVATAR_URL}
          alt="Lara"
          className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-24 sm:w-24"
        />
        <div className="min-w-0">
          <h2 className="font-serif text-4xl leading-none tracking-tight text-brand-navy sm:text-5xl">
            Hi, I'm{' '}
            <img src={laraLogo} alt="lara" className="inline-block h-[1.2em] w-auto align-baseline" />
            <span className="text-brand-gold">.</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-navy/60 sm:text-[15px]">
            I can help you find homes, discover Wispr and Rumr opportunities, or find the right
            buyer for your property. Let's chat about what you're looking for.
          </p>
        </div>

        <div className="pointer-events-none absolute right-8 top-7 hidden -rotate-[8deg] text-right xl:block">
          <p className="font-script text-[28px] leading-[0.95] text-brand-navy/80">
            More possibilities
            <br />
            at home.
          </p>
          <svg viewBox="0 0 120 12" className="ml-auto mt-1 h-3 w-28 text-brand-gold" aria-hidden>
            <path
              d="M2 9 C 30 3, 70 2, 118 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-6 flex max-h-[320px] min-h-[120px] flex-col overflow-y-auto pr-1"
      >
        {messages.length === 0 && !isTyping && (
          <p className="m-auto py-6 text-center text-sm text-brand-navy/40">
            Say hello, or pick one of the options below to get started.
          </p>
        )}
        <AnimatePresence initial={false}>
          {messages.map((message, i) => {
            const showAvatar = i === 0 || messages[i - 1].sender !== message.sender
            return (
              <motion.div
                key={message.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={i === 0 ? '' : showAvatar ? 'mt-4' : 'mt-1.5'}
              >
                <MessageBubble message={message} showAvatar={showAvatar} />
              </motion.div>
            )
          })}
          {isTyping && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={messages.length === 0 ? '' : 'mt-4'}
            >
              <TypingIndicator />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6">
        <QuickActions actions={quickActions} onSelect={handleQuickAction} />
      </div>

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="flex items-center gap-3 rounded-full border border-line bg-white py-2 pl-5 pr-2 transition focus-within:border-brand-navy/20 focus-within:shadow-[0_0_0_4px_rgba(0,29,73,0.04)]">
          <button
            type="button"
            className="shrink-0 text-brand-navy/40 transition-colors hover:text-brand-navy"
            aria-label="Attach file"
          >
            <Paperclip size={18} strokeWidth={1.75} />
          </button>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            type="text"
            placeholder="Ask Lara anything — find homes, explore Wispr and Rumr opportunities, or find the right buyer..."
            className="min-w-0 flex-1 bg-transparent text-[14px] text-brand-navy outline-none placeholder:text-brand-navy/35"
          />
          <motion.button
            type="submit"
            disabled={!draft.trim()}
            whileTap={draft.trim() ? { scale: 0.94 } : undefined}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-navy text-white transition-colors disabled:cursor-not-allowed disabled:bg-canvas disabled:text-brand-navy/30"
            aria-label="Send message"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </form>

      <p className="mt-3 text-center text-[11px] text-brand-navy/35">
        Lara can make mistakes. Please verify important information.
      </p>
    </section>
  )
}
