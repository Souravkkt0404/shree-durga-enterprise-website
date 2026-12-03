import { ArrowDown, ArrowRight, Star } from 'lucide-react'
import { GiCheckMark } from 'react-icons/gi'
import serviceLogo from '../assets/shree-durga-logo.png'
import type { GoogleReviewsResponse } from '../types/googleReview'
import { containerClasses, eyebrowClasses } from '../styles'

type HeroSectionProps = {
  googleReviews: GoogleReviewsResponse | null
}

export default function HeroSection({ googleReviews }: HeroSectionProps) {
  return (
    <section
      className="relative py-[36px] pb-[22px] [background:linear-gradient(112deg,#f8fbf8_0%,#f8fbf8_54%,#f0f7f4_54%,#f0f7f4_100%)] max-[700px]:pt-[43px] max-[700px]:pb-[18px] max-[700px]:[background:linear-gradient(180deg,#f8fbf8_0%,#f8fbf8_55%,#f0f7f4_55%,#f0f7f4_100%)]"
      id="home"
    >
      <div className={`${containerClasses} grid grid-cols-[0.94fr_1.06fr] items-center gap-[52px] max-[900px]:gap-8 max-[700px]:grid-cols-1 max-[700px]:gap-7`}>
        <div className="pt-[13px] pb-[27px] max-[700px]:p-0">
          <div className={`${eyebrowClasses} gap-[9px]`}>
            <span className="size-[7px] shrink-0 rounded-full bg-[#e0a267] shadow-[0_0_0_4px_#f4e5d7]" />
            YOUR LOCAL RO WATER EXPERTS
          </div>
          <h1 className="mt-[22px] mb-[18px] font-manrope text-[clamp(43px,5vw,61px)] font-extrabold leading-[1.12] tracking-[-3.2px] text-ink max-[700px]:mt-[18px] max-[700px]:mb-[13px] max-[700px]:text-[clamp(42px,11vw,56px)] max-[700px]:tracking-[-2.6px]">
            Better water.<br /><span className="text-blue">Better every day.</span>
          </h1>
          <p className="mb-[27px] max-w-[450px] text-[15px] leading-[1.85] text-[#607279] max-[700px]:mb-[21px] max-[700px]:text-[13px] max-[700px]:leading-[1.75]">
            Friendly RO service for homes in Asansol. Get help with water purifiers,
            maintenance and the right solution for your family.
          </p>
          <div className="flex flex-wrap gap-[11px] max-[700px]:gap-[9px]">
            <a
              className="inline-flex min-h-[47px] items-center justify-center gap-[10px] rounded-[7px] border-0 bg-blue px-5 text-[13px] font-bold text-white no-underline shadow-[0_9px_22px_rgba(17,122,131,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0c6972] hover:shadow-[0_11px_26px_rgba(17,122,131,0.23)] max-[700px]:min-h-11 max-[700px]:px-[15px] max-[700px]:text-xs"
              href="#contact"
            >
              Get in touch <ArrowRight size={17} />
            </a>
            <a
              className="inline-flex min-h-[47px] items-center justify-center gap-[10px] rounded-[7px] border-1 border-solid border-deep-blue bg-white px-5 text-[13px] font-bold text-ink no-underline transition duration-200 hover:-translate-y-0.5 hover:border-deep-blue hover:bg-[#f7fbf9] max-[700px]:min-h-11 max-[700px]:px-[15px] max-[700px]:text-xs"
              href="#services"
            >
              Explore services <ArrowDown size={16} />
            </a>
          </div>
          <ul className="flex mt-5 list-none gap-2 p-0 text-xs">
            <li className="flex items-center gap-2">
              <span className="grid size-5 "><GiCheckMark size={13} /></span>
              Multiple brands
            </li>
            <li className="flex items-center gap-2">
              <span className="grid size-5 "><GiCheckMark size={13} /></span>
              Helpful product guidance
            </li>
            <li className="flex items-center gap-2">
              <span className="grid size-5 "><GiCheckMark size={13} /></span>
              Based in Paschim Bardhaman
            </li>
          </ul>
          <div className="mt-7 flex items-center gap-[9px] text-xs text-[#7a8a8d] max-[700px]:mt-5">
            {googleReviews?.averageRating !== null && googleReviews?.averageRating !== undefined && (
              <>
                <div
                  className="flex gap-0.5 text-[#e2a353]"
                  aria-label={`${googleReviews.averageRating.toFixed(1)} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={15}
                      fill={index < Math.round(googleReviews.averageRating!) ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <strong className="text-[13px] text-ink">{googleReviews.averageRating.toFixed(1)}</strong>
                <span>from {googleReviews.totalReviewCount} Google reviews</span>
              </>
            )}
            <a className="text-[11px] font-bold text-blue no-underline hover:underline" href="#reviews">
              See customer reviews
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[450px] overflow-hidden rounded-x max-[700px]:max-w-[290px]">
          <img
            className="size-full object-contain"
            src={serviceLogo}
            alt="Shree Durga Enterprise service range: water filters, geysers, chimneys, and onsite servicing"
          />
        </div>
      </div>
      <div className={`${containerClasses} mt-[35px] flex items-center gap-4 text-[9px] font-bold tracking-[1.6px] text-[#94a5a4] max-[700px]:mt-6 max-[700px]:gap-[9px] max-[700px]:text-[7px] max-[700px]:tracking-[1px]`}>
        <span>TRUSTED LOCAL SERVICE</span>
        <span className="h-px flex-1 bg-[#dfe9e5]" />
        <span>ASANSOL · RANIGANJ · ANDAL · DURGAPUR · WEST BENGAL</span>
      </div>
    </section>
  )
}
