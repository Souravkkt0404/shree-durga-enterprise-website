import { ArrowRight, Droplets, Flame, Wind } from 'lucide-react'
import { whatsappEnquiryLink } from '../constants/business'
import { eyebrowClasses } from '../styles'

const productCards = [
  {
    icon: Droplets,
    eyebrow: 'Pure & fresh',
    title: 'Water Purifiers',
    text: 'Explore Aquaguard and other water purifier options for your household’s needs.',
    enquiry: 'I want to enquire about water purifiers.',
  },
  {
    icon: Wind,
    eyebrow: 'Cleaner cooking',
    title: 'Kitchen Chimneys',
    text: 'Compare chimney styles and features from multiple brands for a more comfortable kitchen.',
    enquiry: 'I want to enquire about kitchen chimneys.',
  },
  {
    icon: Flame,
    eyebrow: 'Seasonal comfort',
    title: 'Water Geysers',
    text: 'Get ready for colder days with hot-water solutions in a range of sizes and styles.',
    enquiry: 'I want to enquire about water geysers.',
  },
]

export default function ProductRangeSection() {
  return (
    <div className="mt-[66px] border-t border-[#e8efeb] pt-[54px] max-[700px]:mt-[49px] max-[700px]:pt-[42px]">
      <div className="mb-[30px] flex items-end justify-between gap-8 max-[700px]:mb-[23px] max-[700px]:block">
        <div>
          <div className={eyebrowClasses}>OUR PRODUCT RANGE</div>
          <h3 className="mt-[13px] font-manrope text-[clamp(29px,3.2vw,38px)] font-extrabold leading-[1.22] tracking-[-1.5px] text-ink max-[700px]:text-[31px]">
            Everyday essentials.<br /><span className="text-blue">Smarter choices.</span>
          </h3>
        </div>
        <p className="mb-[5px] max-w-[390px] text-[13px] leading-[1.8] text-muted max-[700px]:mt-[13px] max-[700px]:text-xs">
          Tell us what your home needs. We’ll help you explore suitable options across the brands we deal in.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-[17px] max-[700px]:grid-cols-1 max-[700px]:gap-3">
        {productCards.map(({ icon: Icon, eyebrow, title, text, enquiry }) => (
          <article
            className="group min-h-[230px] rounded-[9px] border border-[#e8efeb] bg-[#f8fbf8] px-6 pt-[23px] pb-[21px] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(25,57,58,0.08)] max-[700px]:min-h-0 max-[700px]:p-[21px]"
            key={title}
          >
            <div className="flex items-center justify-between text-[#438c8a]">
              <span className="text-[9px] font-bold uppercase tracking-[1px] text-[#6f8584]">{eyebrow}</span>
              <Icon size={23} strokeWidth={1.7} />
            </div>
            <h4 className="mt-[23px] mb-2 font-manrope text-[17px] font-bold tracking-[-0.4px] text-ink max-[700px]:mt-[17px]">
              {title}
            </h4>
            <p className="mb-[17px] min-h-[60px] text-[11px] leading-[1.7] text-[#6d7f81] max-[700px]:mb-[14px] max-[700px]:min-h-0">
              {text}
            </p>
            <a
              className="inline-flex items-center gap-[7px] text-[10px] font-bold text-[#286f71] no-underline"
              href={whatsappEnquiryLink(enquiry)}
              target="_blank"
              rel="noreferrer"
            >
              Enquire about {title.toLowerCase()}
              <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} />
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
