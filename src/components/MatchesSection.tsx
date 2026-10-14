import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Search } from 'lucide-react'
import { moreProperties, properties, type Property } from '../data/mockData'
import MatchesMap from './MatchesMap'
import PropertyCard from './PropertyCard'

const allProperties = [...properties, ...moreProperties]

type Props = {
  onExplore: (area: string) => void
}

export default function MatchesSection({ onExplore }: Props) {
  const [showAll, setShowAll] = useState(false)
  const [highlightedPropertyId, setHighlightedPropertyId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const visibleProperties: Property[] = showAll ? allProperties : properties

  function handleRequest(property: Property) {
    setToast(`Request sent for "${property.title}" — Lara will follow up shortly.`)
    window.setTimeout(() => setToast(null), 3200)
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    onExplore(query.trim())
    setQuery('')
  }

  return (
    <section className="grid grid-cols-1 gap-5 pb-6 lg:grid-cols-[1fr_1.3fr]">
      <div className="flex flex-col rounded-[24px] border border-line bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[15px] font-semibold text-brand-navy">Explore the area</h2>
          <form onSubmit={handleSearch} className="sm:w-64">
            <label className="flex items-center gap-2 rounded-full bg-canvas px-3.5 py-2 text-brand-navy/40 focus-within:text-brand-navy/60">
              <Search size={14} className="shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="Search by city or neighborhood"
                className="min-w-0 flex-1 bg-transparent text-[12.5px] text-brand-navy outline-none placeholder:text-brand-navy/40"
              />
            </label>
          </form>
        </div>
        <div className="mt-4 h-64 lg:h-auto lg:min-h-[240px] lg:flex-1">
          <MatchesMap highlightedPropertyId={highlightedPropertyId} onHoverPin={setHighlightedPropertyId} />
        </div>
      </div>

      <div className="rounded-[24px] border border-line bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[15px] font-semibold text-brand-navy">Private &amp; off-market opportunities</h2>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="shrink-0 whitespace-nowrap text-[13px] font-medium text-brand-navy/60 transition-colors hover:text-brand-navy"
          >
            {showAll ? 'Show less' : 'View all'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <AnimatePresence initial={false}>
            {visibleProperties.map((property) => (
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

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand-navy px-4 py-2.5 text-sm text-white shadow-lg"
          >
            <CheckCircle2 size={16} className="shrink-0 text-emerald-300" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
