import { useState } from 'react'
import { ChevronDown, ChevronRight, PanelLeft, Plus } from 'lucide-react'
import wisprMark from '../assets/wispr-mark.png'
import { LARA_AVATAR_URL, type ChatThread } from '../data/mockData'

type Props = {
  threads: ChatThread[]
  activeThreadId: string
  onSelectThread: (id: string) => void
  onNewChat: () => void
}

export default function Sidebar({ threads, activeThreadId, onSelectThread, onNewChat }: Props) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isThreadsOpen, setIsThreadsOpen] = useState(true)

  return (
    <aside
      className={`hidden shrink-0 flex-col border-r border-line bg-white py-4 transition-[width] duration-300 lg:flex ${
        isCollapsed ? 'w-16 items-center px-2' : 'w-60 px-3'
      }`}
    >
      <div
        className={`mb-5 flex items-center ${isCollapsed ? 'flex-col gap-3' : 'justify-between px-1'}`}
      >
        <img src={wisprMark} alt="Wispr" className="h-7 w-7" />
        <button
          type="button"
          onClick={() => setIsCollapsed((v) => !v)}
          className="rounded-md p-1.5 text-brand-navy/40 transition-colors hover:bg-canvas hover:text-brand-navy"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <PanelLeft size={18} strokeWidth={1.75} />
        </button>
      </div>

      <button
        type="button"
        onClick={onNewChat}
        className={`group mb-3 flex items-center gap-2 rounded-lg py-2 text-[13px] text-brand-navy/60 transition-colors hover:bg-canvas hover:text-brand-navy ${
          isCollapsed ? 'justify-center px-2' : 'px-2'
        }`}
        aria-label="New chat"
      >
        <Plus size={16} className="transition-transform duration-300 group-hover:rotate-90" />
        {!isCollapsed && 'New chat'}
      </button>

      <div
        className={`flex items-center gap-2.5 rounded-xl py-2 ${isCollapsed ? 'justify-center' : 'px-2'}`}
      >
        <span className="relative shrink-0">
          <img src={LARA_AVATAR_URL} alt="Lara" className="h-8 w-8 rounded-full object-cover" />
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400" />
        </span>
        {!isCollapsed && (
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-medium text-brand-navy">Lara Gabriela</span>
            <span className="block truncate text-[11.5px] text-brand-navy/45">
              Your Wispr &amp; Rumr specialist
            </span>
          </span>
        )}
      </div>

      {!isCollapsed && (
        <div className="mt-3 flex min-h-0 flex-col gap-0.5 border-t border-line pt-3">
          <button
            type="button"
            onClick={() => setIsThreadsOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[11px] font-medium uppercase tracking-wider text-brand-navy/40 hover:text-brand-navy/70"
          >
            Chats with Lara
            {isThreadsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>

          <div className="flex flex-col gap-0.5 overflow-y-auto">
            {isThreadsOpen &&
              threads.map((thread) => {
                const isActive = thread.id === activeThreadId
                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => onSelectThread(thread.id)}
                    className={`flex w-full flex-col items-start rounded-lg px-2.5 py-2 text-left transition-colors ${
                      isActive ? 'bg-canvas' : 'hover:bg-canvas/60'
                    }`}
                  >
                    <span className="w-full truncate text-[13px] text-brand-navy">{thread.title}</span>
                    <span className="text-[11px] text-brand-navy/40">{thread.date}</span>
                  </button>
                )
              })}
          </div>
        </div>
      )}
    </aside>
  )
}
