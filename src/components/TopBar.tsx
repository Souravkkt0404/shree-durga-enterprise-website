import { MapPin, Phone } from 'lucide-react'
import { displayPhone, phoneLink } from '../constants/business'
import { containerClasses } from '../styles'

export default function TopBar() {
  return (
    <div className="bg-[#f1f5f9] text-xs text-[#475569] max-[700px]:text-[10px]">
      <div className={`${containerClasses} flex min-h-9 items-center justify-between max-[700px]:min-h-[34px]`}>
        <span className="inline-flex max-w-[54%] items-center gap-2">
          <MapPin size={14} /> Serving Asansol, West Bengal
        </span>
        <a
          className="inline-flex items-center gap-2 no-underline transition-colors hover:text-[#0e333f]"
          href={phoneLink}
        >
          <Phone size={14} /> Call us: {displayPhone}
        </a>
      </div>
    </div>
  )
}
