import { Phone } from 'lucide-react'
import { displayPhone, phoneLink } from '../constants/business'
import { containerClasses } from '../styles'
import logo from '../assets/shree-durga-logo.png';
const currentYear = new Date().getFullYear()

export default function SiteFooter() {
  return (
    <footer className="bg-[#102f38] text-[#d3e1df]">
      <div className={`${containerClasses} flex min-h-[107px] items-center justify-between gap-[25px] max-[700px]:min-h-[135px] max-[700px]:flex-wrap max-[700px]:gap-3 max-[700px]:pt-5 max-[700px]:pb-[17px]`}>
        <a className="inline-flex items-center gap-[11px] no-underline" href="#home">
          <img className="block h-16 w-16 rounded-full bg-white object-cover" src={logo} alt="" />
          <span className="flex flex-col gap-[3px]">
            <strong className="font-manrope text-[14px] font-extrabold leading-none tracking-[1px] text-white">
              SHREE DURGA
            </strong>
            <small className="text-[9px] font-bold tracking-[1.15px] text-[#a6bfbc]">
              ENTERPRISE · RO SERVICE
            </small>
          </span>
        </a>
        <p className="m-0 text-[10px] leading-[1.7] text-[#9cb2b1] max-[700px]:order-3 max-[700px]:w-full">
          Water purification service<br />Asansol, West Bengal
        </p>
        <a
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#e4f0ed] no-underline hover:text-white max-[700px]:text-[11px]"
          href={phoneLink}
        >
          <Phone size={16} /> {displayPhone}
        </a>
      </div>
      <div className={`${containerClasses} flex min-h-[43px] items-center justify-between border-t border-white/10 text-[9px] text-[#8fa9a7] max-[700px]:min-h-[45px] max-[700px]:gap-[10px] max-[700px]:text-[8px]`}>
        <span>© {currentYear} Shree Durga Enterprise. All rights reserved.</span>
        <a className="text-inherit no-underline hover:text-white" href="#home">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
