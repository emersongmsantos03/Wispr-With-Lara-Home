import { Flame, Lock, Sparkles } from 'lucide-react'
import type { Property } from '../data/mockData'

export const BADGE_STYLES = {
  Wispr: { icon: Lock, color: 'text-brand-navy', pin: 'bg-brand-navy' },
  Rumr: { icon: Flame, color: 'text-brand-gold', pin: 'bg-brand-gold' },
  'Matched for you': { icon: Sparkles, color: 'text-brand-purple', pin: 'bg-brand-purple' },
} as const satisfies Record<Property['badge'], unknown>
