import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { phoneLink } from '../constants/business'
import { buttonClasses, containerClasses } from '../styles'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-20 border-b border-[#0a0a0a] bg-white">
      <div className={`${containerClasses} flex min-h-[78px] items-center justify-between max-[700px]:min-h-[68px]`}>
        <a
          className="inline-flex items-center gap-[11px] no-underline"
          href="#home"
          aria-label="Shree Durga Enterprise home"
        >
          <img
            className="block w-[150px] h-[80px] object-contain max-[700px]:h-[56px] max-[700px]:w-[56px]"
            src="/logo.ico"
            alt=""
          />
        </a>
        <button
          type="button"
          className="hidden cursor-pointer border-0 bg-transparent text-black max-[700px]:grid max-[700px]:h-10 max-[700px]:w-10 max-[700px]:place-items-center"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav
          className={`flex items-center gap-[34px] max-[700px]:absolute max-[700px]:top-[67px] max-[700px]:right-0 max-[700px]:left-0 max-[700px]:z-30 max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:gap-0 max-[700px]:border-b max-[700px]:border-line max-[700px]:bg-white max-[700px]:px-5 max-[700px]:pt-2 max-[700px]:pb-[17px] max-[700px]:shadow-[0_12px_20px_rgba(16,54,55,0.07)] ${menuOpen ? 'max-[700px]:flex' : 'max-[700px]:hidden'}`}
          aria-label="Main navigation"
        >
          <a
            className="text-[13px] font-semibold text-[#334155] no-underline transition-colors hover:text-blue max-[700px]:border-b max-[700px]:border-[#eff3f1] max-[700px]:px-1 max-[700px]:py-[13px]"
            href="#services"
            onClick={closeMenu}
          >
            Our services
          </a>
          <a
            className="text-[13px] font-semibold text-[#334155] no-underline transition-colors hover:text-blue max-[700px]:border-b max-[700px]:border-[#eff3f1] max-[700px]:px-1 max-[700px]:py-[13px]"
            href="#about"
            onClick={closeMenu}
          >
            Why choose us
          </a>
          <a
            className="text-[13px] font-semibold text-[#334155] no-underline transition-colors hover:text-blue max-[700px]:border-b max-[700px]:border-[#eff3f1] max-[700px]:px-1 max-[700px]:py-[13px]"
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>
          <a
            className={`${buttonClasses} min-h-[42px] bg-blue px-[17px] text-white hover:bg-[#0c6972] max-[700px]:mt-3`}
            href={phoneLink}
            onClick={closeMenu}
          >
            <Phone size={16} /> Call now
          </a>
        </nav>
      </div>
    </header>
  )
}
