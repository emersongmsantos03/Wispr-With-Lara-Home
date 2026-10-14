import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import type { Property } from '../data/mockData'
import { BADGE_STYLES } from './badges'

type Props = {
  property: Property
  isHighlighted?: boolean
  onHover: (propertyId: string | null) => void
  onRequest: (property: Property) => void
}

export default function PropertyCard({ property, isHighlighted, onHover, onRequest }: Props) {
  const [isSaved, setIsSaved] = useState(false)
  const badge = BADGE_STYLES[property.badge]
  const BadgeIcon = badge.icon
  const city = property.locationLabel.split(',')[0]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      role="button"
      tabIndex={0}
      onClick={() => onRequest(property)}
      onKeyDown={(e) => e.key === 'Enter' && onRequest(property)}
      onMouseEnter={() => onHover(property.id)}
      onMouseLeave={() => onHover(null)}
      className="group flex cursor-pointer flex-col outline-none"
      aria-label={`${property.title}, ${property.price}. Request details`}
    >
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-canvas transition-shadow duration-300 ${
          isHighlighted ? 'ring-2 ring-brand-navy/70 ring-offset-2' : ''
        }`}
      >
        <img
          src={property.images[0]}
          alt={property.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10.5px] font-medium text-brand-navy backdrop-blur">
          <BadgeIcon size={10} className={badge.color} />
          {property.badge === 'Matched for you' ? 'Match' : property.badge}
        </span>

        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setIsSaved((v) => !v)
          }}
          whileTap={{ scale: 0.85 }}
          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/95 backdrop-blur"
          aria-label={isSaved ? 'Unsave property' : 'Save property'}
        >
          <Heart
            size={12}
            className={isSaved ? 'fill-rose-500 text-rose-500' : 'text-brand-navy/60'}
          />
        </motion.button>
      </div>

      <h3 className="mt-2 truncate text-[13px] font-medium text-brand-navy">{property.title}</h3>
      <p className="truncate text-[11.5px] text-brand-navy/50">
        {city} · {property.price}
      </p>
    </motion.div>
  )
}
