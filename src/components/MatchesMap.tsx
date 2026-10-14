import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { mapPins, moreProperties, properties } from '../data/mockData'
import { BADGE_STYLES } from './badges'

const allProperties = [...properties, ...moreProperties]

const LABELS = [
  { name: 'Costa Mesa', top: '18%', left: '14%' },
  { name: 'Irvine', top: '10%', left: '56%' },
  { name: 'Newport Beach', top: '47%', left: '6%' },
  { name: 'Laguna Beach', top: '72%', left: '70%' },
]

const MIN_ZOOM = 1
const MAX_ZOOM = 1.6

type Props = {
  highlightedPropertyId: string | null
  onHoverPin: (propertyId: string | null) => void
}

export default function MatchesMap({ highlightedPropertyId, onHoverPin }: Props) {
  const [zoom, setZoom] = useState(MIN_ZOOM)

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#e6eef2]">
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 200" preserveAspectRatio="none">
          <path
            d="M0 0 H400 V188 C 360 182, 320 176, 280 166 S 200 146, 150 138 S 60 116, 0 120 Z"
            fill="#f4f2ed"
          />
          <path
            d="M0 120 C 60 116, 110 128, 150 138 S 240 156, 280 166 S 360 182, 400 188"
            stroke="#ffffff"
            strokeWidth="3"
            fill="none"
          />
          <g stroke="#e9e5dd" strokeWidth="2" fill="none">
            <path d="M20 0 C 60 40, 100 60, 140 130" />
            <path d="M0 60 C 120 50, 220 70, 400 40" />
            <path d="M260 0 C 250 60, 270 110, 300 170" />
          </g>
        </svg>

        {LABELS.map((label) => (
          <span
            key={label.name}
            className="absolute select-none text-[11px] font-medium text-brand-navy/45"
            style={{ top: label.top, left: label.left, transform: `scale(${1 / zoom})`, transformOrigin: 'left top' }}
          >
            {label.name}
          </span>
        ))}

        {mapPins.map((pin) => {
          const property = allProperties.find((p) => p.id === pin.propertyId)
          if (!property) return null
          const badge = BADGE_STYLES[property.badge]
          const Icon = badge.icon
          const isActive = pin.propertyId === highlightedPropertyId
          return (
            <button
              key={pin.id}
              type="button"
              onMouseEnter={() => onHoverPin(pin.propertyId)}
              onMouseLeave={() => onHoverPin(null)}
              onFocus={() => onHoverPin(pin.propertyId)}
              onBlur={() => onHoverPin(null)}
              className="absolute"
              style={{
                top: pin.top,
                left: pin.left,
                transform: `translate(-50%, -100%) scale(${(isActive ? 1.15 : 1) / zoom})`,
                transformOrigin: 'bottom center',
                transition: 'transform 200ms ease-out',
                zIndex: isActive ? 10 : 1,
              }}
              aria-label={`${property.title}, ${property.price}`}
            >
              {isActive && (
                <span className="absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-brand-navy shadow-sm">
                  {property.price}
                </span>
              )}
              <span
                className={`flex h-7 w-7 rotate-45 items-center justify-center rounded-full rounded-br-none shadow-md ring-2 ring-white ${badge.pin}`}
              >
                <Icon size={12} className="-rotate-45 text-white" />
              </span>
            </button>
          )
        })}
      </div>

      <div className="absolute bottom-3 right-3 flex flex-col overflow-hidden rounded-lg bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 0.2))}
          disabled={zoom >= MAX_ZOOM}
          className="flex h-7 w-7 items-center justify-center text-brand-navy/60 hover:bg-canvas disabled:opacity-30"
          aria-label="Zoom in"
        >
          <Plus size={14} />
        </button>
        <span className="h-px bg-line" />
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - 0.2))}
          disabled={zoom <= MIN_ZOOM}
          className="flex h-7 w-7 items-center justify-center text-brand-navy/60 hover:bg-canvas disabled:opacity-30"
          aria-label="Zoom out"
        >
          <Minus size={14} />
        </button>
      </div>
    </div>
  )
}
