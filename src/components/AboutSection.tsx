import { ArrowRight, Check, Droplets } from 'lucide-react'
import { containerClasses, eyebrowClasses, sectionPaddingClasses, sectionTitleClasses } from '../styles'

export default function AboutSection() {
  return (
    <section className={`${sectionPaddingClasses} bg-[#f5f8f5]`} id="about">
      <div className={`${containerClasses} grid grid-cols-2 items-center gap-[88px] max-[900px]:gap-12 max-[700px]:grid-cols-1 max-[700px]:gap-[35px]`}>
        <div className="relative min-h-[405px] max-[700px]:min-h-[310px]">
          <div className="absolute inset-[0_40px_30px_0] overflow-hidden rounded-[8px_8px_74px_8px] max-[700px]:inset-[0_28px_25px_0]">
            <img
              className="h-full w-full object-cover object-[center_53%]"
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
              alt="Sunlit kitchen at home"
            />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(18,44,40,0.16),transparent)]" />
          </div>
          <div className="absolute right-0 bottom-0 w-[235px] rounded-[7px] bg-white px-[21px] py-[19px] shadow-[0_14px_34px_rgba(25,57,58,0.1)] max-[700px]:w-[205px] max-[700px]:p-4">
            <span className="font-serif text-[39px] font-bold leading-[0.8] text-[#d7a26e]">“</span>
            <p className="mt-1 mb-[11px] font-manrope text-sm font-semibold leading-[1.5] text-[#25414a]">
              Good water care starts with a conversation.
            </p>
            <small className="text-[8px] font-bold tracking-[1px] text-[#97a6a4]">
              SHREE DURGA ENTERPRISE
            </small>
          </div>
          <div className="absolute top-7 right-3 grid size-[78px] rotate-[9deg] place-content-center justify-items-center gap-[3px] rounded-full border-[5px] border-[#f5f8f5] bg-blue text-white">
            <Droplets size={26} />
            <span className="text-center text-[7px] font-bold leading-[1.35] tracking-[1px]">
              LOCAL<br />CARE
            </span>
          </div>
        </div>
        <div>
          <div className={eyebrowClasses}>A NEIGHBOURHOOD BUSINESS</div>
          <h2 className={`${sectionTitleClasses} mb-[17px] max-w-[470px]`}>
            Here to make clean water <span className="text-blue">feel simple.</span>
          </h2>
          <p className="m-0 text-[13px] leading-[1.85] text-[#6a7b7e]">
            Shree Durga Enterprise is a water purification service based in Asansol.
            We believe finding help for your RO purifier should be straightforward,
            personal and close to home.
          </p>
          <ul className="my-[23px] grid list-none gap-[13px] p-0 text-xs text-[#425b60]">
            <li className="flex items-center gap-[10px]">
              <span className="grid size-5 place-items-center rounded-full bg-[#dfeee7] text-[#378376]">
                <Check size={14} />
              </span>
              Helpful guidance for your water purifier
            </li>
            <li className="flex items-center gap-[10px]">
              <span className="grid size-5 place-items-center rounded-full bg-[#dfeee7] text-[#378376]">
                <Check size={14} />
              </span>
              Local service in Asansol
            </li>
            <li className="flex items-center gap-[10px]">
              <span className="grid size-5 place-items-center rounded-full bg-[#dfeee7] text-[#378376]">
                <Check size={14} />
              </span>
              Easy, direct phone enquiries
            </li>
          </ul>
          <a className="group inline-flex items-center gap-2 text-xs font-bold text-blue no-underline" href="#contact">
            Talk to our team
            <ArrowRight className="transition-transform group-hover:translate-x-1" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
