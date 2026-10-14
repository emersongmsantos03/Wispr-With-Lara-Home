import { ChevronDown, CircleUserRound } from 'lucide-react'
import Logo from './Logo'

const navItems = ['Buy', 'Sell', 'Off-Market', 'Find an Agent', 'Market Insights']

export default function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-line bg-white/70 px-4 backdrop-blur sm:px-8">
      <Logo />

      <nav className="hidden items-center gap-7 text-[13.5px] text-brand-navy/70 md:flex">
        {navItems.map((item) => (
          <a key={item} href="#" className="transition-colors hover:text-brand-navy">
            {item}
          </a>
        ))}
        <button
          type="button"
          className="flex items-center gap-1 transition-colors hover:text-brand-navy"
        >
          More
          <ChevronDown size={14} />
        </button>
      </nav>

      <button
        type="button"
        className="rounded-full p-1 text-brand-navy/60 transition-colors hover:text-brand-navy"
        aria-label="Account menu"
      >
        <CircleUserRound size={26} strokeWidth={1.5} />
      </button>
    </header>
  )
}
