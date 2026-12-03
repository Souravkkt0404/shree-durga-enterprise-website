import { ArrowRight, Droplets, ShieldCheck, Wrench } from 'lucide-react'
import ProductRangeSection from './ProductRangeSection'
import { containerClasses, eyebrowClasses, sectionPaddingClasses, sectionTitleClasses } from '../styles'

const serviceCards = [
  {
    number: '01',
    icon: Droplets,
    title: 'RO installation',
    text: 'Get help choosing and setting up a water purifier that suits your home.',
    className: 'bg-[#eef7f7] border-[#e4f0ef]',
    iconClassName: 'text-[#438c8a]',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'Repair & servicing',
    text: 'Talk to us when your purifier needs attention or a routine service.',
    className: 'bg-[#fdf5ee] border-[#f6ede4]',
    iconClassName: 'text-[#be8355]',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Filter replacement',
    text: 'Ask about filter changes and the right replacement for your RO system.',
    className: 'bg-[#f2f7ef] border-[#e9f0e5]',
    iconClassName: 'text-[#739360]',
  },
]

export default function ServicesSection() {
  return (
    <section className={`${sectionPaddingClasses} bg-white`} id="services">
      <div className={containerClasses}>
        <div className="mb-[38px] flex items-end justify-between gap-8 max-[700px]:mb-[26px] max-[700px]:block">
          <div>
            <div className={eyebrowClasses}>HOW WE CAN HELP</div>
            <h2 className={sectionTitleClasses}>
              Care for your water,<br /><span className="text-blue">from start to flow.</span>
            </h2>
          </div>
          <p className="mb-[5px] max-w-[390px] text-sm leading-[1.8] text-muted max-[700px]:mt-[13px] max-[700px]:text-xs">
            From choosing a purifier to keeping it running smoothly, we're here to make clean water easier at home.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[17px] max-[700px]:grid-cols-1 max-[700px]:gap-3">
          {serviceCards.map(({ number, icon: Icon, title, text, className, iconClassName }) => (
            <article
              className={`group min-h-[245px] rounded-[9px] border px-[25px] pt-[25px] pb-[21px] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(25,57,58,0.08)] max-[700px]:min-h-0 max-[700px]:p-[21px] ${className}`}
              key={title}
            >
              <div className={`flex items-center justify-between ${iconClassName}`}>
                <span className="text-[10px] font-bold tracking-[1px] opacity-80">{number}</span>
                <Icon size={24} strokeWidth={1.7} />
              </div>
              <h3 className="mt-6 mb-2 font-manrope text-lg font-bold tracking-[-0.5px] text-ink max-[700px]:mt-[17px]">
                {title}
              </h3>
              <p className="mb-[18px] min-h-[47px] text-xs leading-[1.65] text-[#6d7f81] max-[700px]:mb-[14px] max-[700px]:min-h-0">
                {text}
              </p>
              <a
                className="inline-flex items-center gap-[7px] text-[11px] font-bold text-[#286f71] no-underline"
                href="#contact"
                aria-label={`Enquire about ${title}`}
              >
                Ask us about this <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-[17px] text-center text-[11px] text-[#8a9a9a]">
          Have a different purifier question? Give us a call and we’ll be happy to help.
        </p>
        <ProductRangeSection />
      </div>
    </section>
  )
}
