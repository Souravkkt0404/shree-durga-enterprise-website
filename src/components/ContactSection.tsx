import { useDispatch, useSelector } from 'react-redux'
import { ArrowRight, ChevronDown, Headphones, MapPin, Phone } from 'lucide-react'
import type { FormEvent } from 'react'
import { displayPhone, googleMapsLink, phoneLink, whatsappEnquiryLink } from '../constants/business'
import { resetEnquiry, setEnquiryField } from '../features/enquiry/enquirySlice'
import type { AppDispatch, RootState } from '../store'
import { buttonClasses, containerClasses, controlClasses, sectionPaddingClasses } from '../styles'
import SectionHeading from './SectionHeading'

export default function ContactSection() {
  const dispatch = useDispatch<AppDispatch>()
  const enquiry = useSelector((state: RootState) => state.enquiry)

  const updateField = (field: keyof typeof enquiry, value: string) => {
    dispatch(setEnquiryField({ field, value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = [
      `my name is ${enquiry.name}.`,
      `I need help with: ${enquiry.service}.`,
      enquiry.phone ? `My phone number is ${enquiry.phone}.` : '',
      enquiry.message ? `Details: ${enquiry.message}` : '',
    ]
      .filter(Boolean)
      .join(' ')

    window.open(whatsappEnquiryLink(message), '_blank', 'noopener,noreferrer')
    dispatch(resetEnquiry())
  }

  return (
    <section className={`${sectionPaddingClasses} bg-[#f8fbf8]`} id="contact">
      <div className={`${containerClasses} grid grid-cols-[0.9fr_1.1fr] items-center gap-[90px] max-[900px]:gap-[45px] max-[700px]:grid-cols-1 max-[700px]:gap-[33px]`}>
        <div>
          <SectionHeading
            align="left"
            className="mb-[25px]"
            eyebrow="Let’s talk"
            title="Need a hand with your purifier, geyser or chimney?"
            subtitle="Call us or send a quick enquiry. We’ll help you figure out the next step."
          />
          <a className="group flex w-fit items-center gap-3 no-underline" href={phoneLink}>
            <span className="grid size-[43px] place-items-center rounded-lg bg-[#e5f1ed] text-blue">
              <Phone size={19} />
            </span>
            <span className="grid gap-[5px]">
              <small className="text-[8px] font-bold tracking-[1px] text-[#8b9b9b]">
                CALL SHREE DURGA ENTERPRISE
              </small>
              <strong className="font-manrope text-lg font-bold text-ink">{displayPhone}</strong>
            </span>
            <ArrowRight className="ml-[7px] text-blue transition-transform group-hover:translate-x-1" size={18} />
          </a>
          <a
            className="group mt-7 flex gap-[11px] border-t border-[#e1eae6] pt-5 text-blue no-underline"
            href={googleMapsLink}
            target="_blank"
            rel="noreferrer"
            aria-label="Open SD RO SERVICE, Asansol in Google Maps"
          >
            <MapPin className="shrink-0" size={19} />
            <span className="grid gap-[5px]">
              <strong className="text-[11px] text-[#42595e] transition-colors group-hover:text-blue">
                Visit our location
              </strong>
              <span className="text-[10px] leading-[1.65] text-[#7c8b8d]">
                SB Gorai Rd, Master Para, Islampur,<br />Chelidanga, Asansol, West Bengal 713301
              </span>
              <span className="inline-flex items-center gap-[5px] text-[10px] font-bold text-[#286f71]">
                Open in Google Maps
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={13} />
              </span>
            </span>
          </a>
        </div>
        <form
          className="rounded-[10px] border border-[#e9efec] bg-white p-[29px] shadow-[0_16px_50px_rgba(23,63,59,0.06)] max-[700px]:px-[18px] max-[700px]:py-[22px]"
          onSubmit={handleSubmit}
        >
          <div className="mb-[21px] flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-[#e9f4f1] text-blue">
              <Headphones size={20} />
            </span>
            <div>
              <h3 className="mb-1 font-manrope text-base font-bold text-ink">Send an enquiry</h3>
              <p className="m-0 text-[10px] text-[#849295]">We’ll get back to you about your purifier.</p>
            </div>
          </div>
          <label className="mt-[14px] mb-[6px] block text-[10px] font-bold text-[#41575c]" htmlFor="name">
            Your name
          </label>
          <input
            className={`${controlClasses} h-[39px] px-[11px]`}
            id="name"
            name="name"
            autoComplete="name"
            placeholder="e.g. Priya Das"
            value={enquiry.name}
            onChange={(event) => updateField('name', event.target.value)}
            required
          />
          <label className="mt-[14px] mb-[6px] block text-[10px] font-bold text-[#41575c]" htmlFor="phone">
            Phone number <span className="font-normal text-[#9aa8a8]">(optional)</span>
          </label>
          <input
            className={`${controlClasses} h-[39px] px-[11px]`}
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your contact number"
            value={enquiry.phone}
            onChange={(event) => updateField('phone', event.target.value)}
          />
          <label className="mt-[14px] mb-[6px] block text-[10px] font-bold text-[#41575c]" htmlFor="service">
            What do you need help with?
          </label>
          <div className="relative">
            <select
              className={`${controlClasses} h-[39px] appearance-none py-0 pr-[35px] pl-[11px]`}
              id="service"
              name="service"
              value={enquiry.service}
              onChange={(event) => updateField('service', event.target.value)}
            >
              <option value="RO purifier service">RO purifier service</option>
              <option value="RO installation">RO installation</option>
              <option value="Repair or maintenance">Repair or maintenance</option>
              <option value="Filter replacement">Filter replacement</option>
              <option value="Something else">Something else</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-[11px] right-[11px] text-[#788c8d]" size={17} />
          </div>
          <label className="mt-[14px] mb-[6px] block text-[10px] font-bold text-[#41575c]" htmlFor="message">
            A few details <span className="font-normal text-[#9aa8a8]">(optional)</span>
          </label>
          <textarea
            className={`${controlClasses} min-h-[74px] resize-y px-[11px] py-[10px]`}
            id="message"
            name="message"
            rows={3}
            placeholder="Tell us a little about what you need..."
            value={enquiry.message}
            onChange={(event) => updateField('message', event.target.value)}
          />
          <button
            className={`${buttonClasses} mt-[18px] min-h-11 w-full bg-blue px-5 text-white shadow-[0_9px_22px_rgba(17,122,131,0.18)] hover:bg-[#0c6972] hover:shadow-[0_11px_26px_rgba(17,122,131,0.23)]`}
            type="submit"
          >
            Continue to Chat <ArrowRight size={17} />
          </button>
          <p className="mt-[10px] mb-0 text-center text-[9px] leading-[1.6] text-[#96a4a3]">
            Your message opens in WhatsApp for you to send. We don’t store your details on this website.
          </p>
        </form>
      </div>
    </section>
  )
}
