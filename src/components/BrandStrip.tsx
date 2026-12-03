import { Droplets, Flame, Plus, ShieldCheck, Wind } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { containerClasses } from '../styles'

const brandChips: { label: string; icon: LucideIcon; iconColor: string; tile: string }[] = [
  { label: 'Aquaguard', icon: ShieldCheck, iconColor: 'text-[#438c8a]', tile: 'bg-[#eef7f7]' },
  { label: 'Water Purifiers', icon: Droplets, iconColor: 'text-[#438c8a]', tile: 'bg-[#eef7f7]' },
  { label: 'Kitchen Chimneys', icon: Wind, iconColor: 'text-[#739360]', tile: 'bg-[#f2f7ef]' },
  { label: 'Geysers', icon: Flame, iconColor: 'text-[#be8355]', tile: 'bg-[#fdf5ee]' },
  { label: 'And more', icon: Plus, iconColor: 'text-[#6f8584]', tile: 'bg-[#eff3f1]' },
]

export default function BrandStrip() {
  return (
    <div className="border-y border-[#dfe9e4] bg-[#e9f1ed]">
      <div
        className={`${containerClasses} flex min-h-[140px] items-center justify-between gap-8 py-6 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-4`}
      >
        <p className="text-[13px] font-bold uppercase tracking-[1.8px] text-[#6f8584] max-[700px]:text-[11px]">
          Multiple brands, more choice
        </p>
        <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0 max-[600px]:gap-2">
          {brandChips.map(({ label, icon: Icon, iconColor, tile }) => (
            <li
              className="inline-flex items-center gap-[5px] rounded-[10px] border border-[#dfe9e4] bg-white py-[10px] pr-[18px] pl-[10px] text-[15px] font-bold text-[#2f4a4c] shadow-[0_2px_6px_rgba(25,57,58,0.04)] max-[700px]:py-2 max-[700px]:pr-[13px] max-[700px]:pl-2 max-[700px]:text-xs"
              key={label}
            >
              <span className={`flex h-7 w-7 items-center justify-center rounded-[7px] ${tile} ${iconColor} max-[700px]:h-6 max-[700px]:w-6`}>
                <Icon size={15} strokeWidth={2} />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
