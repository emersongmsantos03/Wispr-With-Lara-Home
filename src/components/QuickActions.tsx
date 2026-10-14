import { motion } from 'framer-motion'
import { Flame, HelpCircle, Home, Lock, MapPin, Sparkles, Users } from 'lucide-react'
import type { QuickAction } from '../data/mockData'

const ICONS = {
  lock: Lock,
  help: HelpCircle,
  users: Users,
  home: Home,
  flame: Flame,
  pin: MapPin,
  sparkles: Sparkles,
} as const

// Soft tint per action: background, icon color, hover border.
const TINTS: Record<QuickAction['icon'], string> = {
  lock: 'bg-[#f1f4f9] text-brand-navy hover:border-brand-navy/20',
  help: 'bg-[#faf5ec] text-brand-gold hover:border-brand-gold/30',
  users: 'bg-[#f0f6f2] text-brand-green hover:border-brand-green/30',
  home: 'bg-[#f4f2fa] text-brand-purple hover:border-brand-purple/30',
  flame: 'bg-[#faf5ec] text-brand-gold hover:border-brand-gold/30',
  pin: 'bg-[#f1f4f9] text-brand-navy hover:border-brand-navy/20',
  sparkles: 'bg-[#f4f2fa] text-brand-purple hover:border-brand-purple/30',
}

type Props = {
  actions: QuickAction[]
  onSelect: (action: QuickAction) => void
}

export default function QuickActions({ actions, onSelect }: Props) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 lg:grid-cols-5">
      {actions.map((action, i) => {
        const Icon = ICONS[action.icon]
        return (
          <motion.button
            key={action.id}
            type="button"
            onClick={() => onSelect(action)}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            whileTap={{ scale: 0.97 }}
            className={`flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-transparent px-4 py-3 text-[13px] font-medium transition-colors ${TINTS[action.icon]}`}
          >
            <Icon size={16} strokeWidth={1.75} className="shrink-0" />
            <span className="text-brand-navy/80">{action.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
