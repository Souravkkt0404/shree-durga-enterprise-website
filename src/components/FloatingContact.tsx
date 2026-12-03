import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { phoneLink, whatsappEnquiryLink } from '../constants/business'

const buttonClasses =
  'grid size-[46px] place-items-center rounded-full text-white no-underline shadow-[0_8px_22px_rgba(0,0,0,0.18)] transition duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-2 max-[700px]:size-[54px]'

export default function FloatingContact() {
  return (
    <div className="fixed right-6 bottom-6 z-40 flex flex-col gap-[14px] max-[700px]:right-4 max-[700px]:bottom-4 max-[700px]:gap-3">
      <a
        className={`${buttonClasses} bg-[#f5b400] text-[#111] focus-visible:outline-[#f5b400]`}
        href={phoneLink}
        aria-label="Call Shree Durga Enterprise"
        title="Call us"
      >
        <FaPhoneAlt className="-scale-x-100 text-[24px] max-[700px]:text-[21px]" />
      </a>
      <a
        className={`${buttonClasses} bg-[#25d366] focus-visible:outline-[#25d366]`}
        href={whatsappEnquiryLink('I would like to enquire about your services.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Shree Durga Enterprise on WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-[32px] max-[700px]:text-[28px]" />
      </a>
    </div>
  )
}
