import { motion } from 'framer-motion'
import { Home, KeyRound } from 'lucide-react'
import type { QuickAction } from '../data/mockData'

const ICONS = {
  key: KeyRound,
  home: Home,
} as const

// Soft tint per action: background, icon color, hover border.
const TINTS: Record<QuickAction['icon'], string> = {
  key: 'bg-[#f1f4f9] text-brand-navy hover:border-brand-navy/20',
  home: 'bg-[#faf5ec] text-brand-gold hover:border-brand-gold/30',
}

type Props = {
  actions: QuickAction[]
  onSelect: (action: QuickAction) => void
}

export default function QuickActions({ actions, onSelect }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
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
            className={`flex items-center justify-center gap-2 rounded-xl border border-transparent px-4 py-3.5 text-[14px] font-medium transition-colors ${TINTS[action.icon]}`}
          >
            <Icon size={16} strokeWidth={1.75} className="shrink-0" />
            <span className="text-brand-navy/80">{action.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
