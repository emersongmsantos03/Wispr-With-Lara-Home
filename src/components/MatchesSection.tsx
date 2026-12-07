import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowDown, Search } from 'lucide-react'
import { LARA_AVATAR_URL, moreProperties, properties, type Property } from '../data/mockData'
import MatchesMap from './MatchesMap'
import PropertyCard from './PropertyCard'

const allProperties = [...properties, ...moreProperties]

type Props = {
  onAskLara: (text: string) => void
}

export default function MatchesSection({ onAskLara }: Props) {
  const [highlightedPropertyId, setHighlightedPropertyId] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  function handleRequest(property: Property) {
    const city = property.locationLabel.split(',')[0]
    onAskLara(`Tell me more about ${property.title} in ${city} (${property.price})`)
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    onAskLara(`I'm looking for homes in ${query.trim()}`)
    setQuery('')
  }

  return (
    <section className="rounded-[28px] border border-line bg-white p-4 shadow-[0_1px_2px_rgba(0,29,73,0.04),0_12px_40px_-24px_rgba(0,29,73,0.18)] sm:p-5">
      <div className="flex flex-col gap-4 px-1 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <h1 className="font-serif text-3xl leading-tight tracking-tight text-brand-navy sm:text-4xl">
            Find your next home<span className="text-brand-gold">.</span>
          </h1>
          <p className="mt-1 text-sm text-brand-navy/60">
            Search homes near you, including private &amp; off-market listings you won't find anywhere else.
          </p>
        </div>

        <form onSubmit={handleSearch} className="w-full lg:w-[380px]">
          <label className="flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-4 pr-1.5 text-brand-navy/40 transition focus-within:border-brand-navy/20 focus-within:text-brand-navy/60 focus-within:shadow-[0_0_0_4px_rgba(0,29,73,0.04)]">
            <Search size={16} className="shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="City, neighborhood or ZIP"
              className="min-w-0 flex-1 bg-transparent text-[14px] text-brand-navy outline-none placeholder:text-brand-navy/40"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-brand-navy px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
            >
              Search
            </button>
          </label>
        </form>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:h-[clamp(340px,calc(100vh-320px),540px)] lg:grid-cols-[1.45fr_1fr]">
        <div className="relative h-72 sm:h-80 lg:h-full">
          <MatchesMap highlightedPropertyId={highlightedPropertyId} onHoverPin={setHighlightedPropertyId} />

          <a
            href="#lara-chat"
            className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3.5 text-[12.5px] font-medium text-brand-navy shadow-md transition-transform hover:-translate-y-0.5"
          >
            <img src={LARA_AVATAR_URL} alt="" className="h-7 w-7 rounded-full object-cover" />
            Not seeing it? Ask Lara
            <ArrowDown size={14} className="text-brand-navy/50" />
          </a>
        </div>

        <div className="flex min-h-0 flex-col">
          <h2 className="px-1 text-[14px] font-semibold text-brand-navy">
            {allProperties.length} homes · private &amp; off-market
          </h2>

          <div className="mt-3 grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-y-auto pr-1 sm:grid-cols-3 lg:grid-cols-2">
            <AnimatePresence initial={false}>
              {allProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  isHighlighted={property.id === highlightedPropertyId}
                  onHover={setHighlightedPropertyId}
                  onRequest={handleRequest}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
