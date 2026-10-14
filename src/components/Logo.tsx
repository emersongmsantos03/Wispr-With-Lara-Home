import laraLogo from '../assets/lara-logo.png'
import wisprLogo from '../assets/wispr-logo.png'

export default function Logo() {
  return (
    <span className="flex items-baseline gap-1.5 text-brand-navy">
      {/* the "p" descender takes ~30% of the image height; shift it down so the letters sit on the baseline */}
      <img src={wisprLogo} alt="Wispr" className="h-9 w-auto translate-y-[11px]" />
      <span className="text-sm text-brand-navy/60">with</span>
      <img src={laraLogo} alt="lara" className="h-8 w-auto" />
    </span>
  )
}
