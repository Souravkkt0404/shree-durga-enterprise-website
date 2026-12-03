import { ArrowRight, Droplets, Flame, Sparkles, Wind } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Carousel from './Carousel'
import ProductRangeSection from './ProductRangeSection'
import SectionHeading from './SectionHeading'
import { whatsappEnquiryLink } from '../constants/business'
import { containerClasses, sectionPaddingClasses } from '../styles'
import activaGeyserImage from '../assets/activa-geyser-repair.webp'
import chimneyImage from '../assets/services/chimney.svg'
import geyserImage from '../assets/services/geyser.svg'
import purifierImage from '../assets/services/purifier.svg'

type Category = 'purifier' | 'geyser' | 'cleaning' | 'chimney'

// Placeholder images per category. Give a service its own `image` to override.
const categoryStyles: Record<
  Category,
  { icon: LucideIcon; label: string; tile: string; iconColor: string; image: string }
> = {
  purifier: { icon: Droplets, label: 'Water purifier', tile: 'bg-[#eef7f7]', iconColor: 'text-[#438c8a]', image: purifierImage },
  geyser: { icon: Flame, label: 'Geyser', tile: 'bg-[#fdf5ee]', iconColor: 'text-[#be8355]', image: geyserImage },
  cleaning: { icon: Sparkles, label: 'Geyser', tile: 'bg-[#fdf5ee]', iconColor: 'text-[#be8355]', image: geyserImage },
  chimney: { icon: Wind, label: 'Chimney', tile: 'bg-[#f2f7ef]', iconColor: 'text-[#739360]', image: chimneyImage },
}

const serviceImages: Record<string, string> = {
  'Activa Geyser Repair': activaGeyserImage,
}

const geyserBrands = [
  'Activa', 'AO Smith', 'Bajaj', 'Candes', 'Crompton', 'Haier', 'Havells',
]

const services: { title: string; text: string; category: Category }[] = [
  {
    title: 'RO Water Purifier Installation',
    text: 'Installation for RO, UV and UF systems with proper fitting, water connections, filter setup and leak checks.',
    category: 'purifier',
  },
  {
    title: 'Chimney Repair',
    text: 'Repair for weak suction, motor or fan noise, switch and panel faults, lighting and other chimney problems.',
    category: 'chimney',
  },
  {
    title: 'RO Water Purifier Repair',
    text: 'Repair for RO, UV and UF systems covering low flow, leakage, poor purification, filter and electrical issues.',
    category: 'purifier',
  },
  {
    title: 'Chimney Deep Cleaning',
    text: 'Degreasing of filters, blower and hood to remove oil buildup and restore suction performance.',
    category: 'chimney',
  },
  
  {
    title: 'RO Filter Replacement',
    text: 'Timely filter and membrane changes with the right replacement parts for your RO system.',
    category: 'purifier',
  },
  {
    title: 'Chimney Installation',
    text: 'Wall or ceiling mounting, duct fitting, electrical connection and a suction check for your kitchen chimney.',
    category: 'chimney',
  },
  {
    title: 'Geyser Repair',
    text: 'Doorstep help for no heating, leakage, thermostat, heating element and electrical problems.',
    category: 'geyser',
  },
  {
    title: 'Geyser Fitting & Installation',
    text: 'Wall mounting, water connections, electrical checks, leakage inspection and basic operation checks.',
    category: 'geyser',
  },
  {
    title: 'Geyser Cleaning & Descaling',
    text: 'Remove scale, sediment and buildup to improve heating performance and help maintain your water heater.',
    category: 'cleaning',
  },
  ...geyserBrands.map((brand) => ({
    title: `${brand} Geyser Repair`,
    text: `${brand} geyser repair for heating issues, leakage, thermostat, heating element and other water heater problems.`,
    category: 'geyser' as const,
  })),
]

export default function ServicesSection() {
  return (
    <section className={`${sectionPaddingClasses} bg-white`} id="services">
      <div className={containerClasses}>
        <SectionHeading
          className="mb-[40px] max-[700px]:mb-[26px]"
          eyebrow="Our services"
          title="Choose the service you need."
          subtitle="Repair, installation and maintenance for RO water purifiers, geysers and kitchen chimneys."
        />

        <Carousel
          items={services}
          getKey={(service) => service.title}
          ariaLabel="Our services"
          itemLabel="service"
          renderItem={({ title, text, category }) => {
            const { icon: Icon, label, tile, iconColor, image } = categoryStyles[category]
            return (
              <article className="group flex h-full flex-col overflow-hidden rounded-[9px] border border-solid border-[#d9e4e0] bg-[#fbfcfb] transition duration-200 hover:-translate-y-1 hover:border-[#c5d8d2] hover:bg-white hover:shadow-[0_14px_34px_rgba(25,57,58,0.08)]">
                <div className="aspect-[8/5] overflow-hidden border-b border-[#d9e4e0]">
                  <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src={serviceImages[title] ?? image}
                    alt={title}
                    loading="lazy"
                    draggable={false}
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-[8px] ${tile} ${iconColor}`}>
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[1px] text-[#8a9a9a]">{label}</span>
                  </div>
                  <h3 className="mt-4 mb-2 font-manrope text-[15px] font-bold leading-[1.35] tracking-[-0.3px] text-ink">
                    {title}
                  </h3>
                  <p className="mb-4 flex-1 text-[11px] leading-[1.7] text-[#6d7f81]">{text}</p>
                  <a
                    className="inline-flex items-center gap-[7px] text-[10px] font-bold text-[#286f71] no-underline"
                    href={whatsappEnquiryLink(`I want to enquire about ${title}.`)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Enquire about ${title} on WhatsApp`}
                  >
                    Enquire now <ArrowRight className="transition-transform group-hover:translate-x-1" size={14} />
                  </a>
                </div>
              </article>
            )
          }}
        />

        <ProductRangeSection />
      </div>
    </section>
  )
}
