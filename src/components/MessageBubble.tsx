import { User } from 'lucide-react'
import { LARA_AVATAR_URL, type ChatMessage } from '../data/mockData'

type Props = {
  message: ChatMessage
  showAvatar: boolean
}

export default function MessageBubble({ message, showAvatar }: Props) {
  const isUser = message.sender === 'user'

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {showAvatar ? (
        isUser ? (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-canvas text-brand-navy/50">
            <User size={16} />
          </span>
        ) : (
          <img src={LARA_AVATAR_URL} alt="Lara" className="h-9 w-9 shrink-0 rounded-full object-cover" />
        )
      ) : (
        <span className="w-9 shrink-0" aria-hidden />
      )}
      <div className={`flex max-w-[80%] flex-col sm:max-w-[62%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
            isUser
              ? 'rounded-tr-md bg-[#eef1f7] text-brand-navy'
              : 'rounded-tl-md bg-canvas text-brand-navy/85'
          }`}
        >
          {message.text}
        </div>
        {message.time && (
          <span className="mt-1 px-1 text-[11px] text-brand-navy/35">{message.time}</span>
        )}
      </div>
    </div>
  )
}
