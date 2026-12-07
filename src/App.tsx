import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ChatCard from './components/ChatCard'
import Header from './components/Header'
import MatchesSection from './components/MatchesSection'
import Sidebar from './components/Sidebar'
import {
  createThread,
  getLaraReply,
  initialThreads,
  timeLabel,
  type ChatMessage,
  type ChatThread,
} from './data/mockData'

function App() {
  const [threads, setThreads] = useState<ChatThread[]>(initialThreads)
  const [activeThreadId, setActiveThreadId] = useState(initialThreads[0].id)
  const [typingThreadId, setTypingThreadId] = useState<string | null>(null)

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0]
  const chatRef = useRef<HTMLDivElement>(null)

  function askLara(text: string) {
    handleSend(text)
    chatRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleNewChat() {
    const thread = createThread()
    setThreads((prev) => [thread, ...prev])
    setActiveThreadId(thread.id)
  }

  function handleSend(text: string, quickActionId?: string) {
    const trimmed = text.trim()
    if (!trimmed) return

    const threadId = activeThreadId
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: timeLabel(),
    }

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [...t.messages, userMessage],
              title: t.title === 'New Chat' && t.messages.length === 0 ? trimmed.slice(0, 28) : t.title,
            }
          : t,
      ),
    )
    setTypingThreadId(threadId)

    window.setTimeout(() => {
      setTypingThreadId((current) => (current === threadId ? null : current))
      const replyText = getLaraReply(trimmed, quickActionId)
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  { id: `l-${Date.now()}`, sender: 'lara', text: replyText, time: timeLabel() },
                ],
              }
            : t,
        ),
      )
    }, 1100)
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-canvas">
      <Sidebar
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={setActiveThreadId}
        onNewChat={handleNewChat}
      />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <Header />

        <main className="relative flex-1 overflow-y-auto">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 lg:py-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <MatchesSection onAskLara={askLara} />
            </motion.div>

            <motion.div
              ref={chatRef}
              id="lara-chat"
              className="scroll-mt-5 pb-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
            >
              <ChatCard
                key={activeThread.id}
                messages={activeThread.messages}
                isTyping={typingThreadId === activeThread.id}
                onSend={handleSend}
              />
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
