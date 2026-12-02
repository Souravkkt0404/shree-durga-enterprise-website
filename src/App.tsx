import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Droplets,
  Headphones,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store'
import { resetEnquiry, setEnquiryField } from './features/enquiry/enquirySlice'
import './App.css'

const internationalNumber = '918293364040'
const displayPhone = '082933 64040'
const phoneLink = `tel:+${internationalNumber}`
const currentYear = new Date().getFullYear()
const googleListing =
  'https://www.google.com/maps/place/SD+RO+SERVICE/@23.6768157,86.9686407,17z/data=!3m1!4b1!4m6!3m5!1s0x39f71f0009d9a739:0x75e03a32b0a7af44!8m2!3d23.6768157!4d86.9686407!16s%2Fg%2F11mt7xt2z_'

const serviceCards = [
  {
    number: '01',
    icon: Droplets,
    title: 'RO installation',
    text: 'Get help choosing and setting up a water purifier that suits your home.',
    className: 'service-card--blue',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'Repair & servicing',
    text: 'Talk to us when your purifier needs attention or a routine service.',
    className: 'service-card--peach',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Filter replacement',
    text: 'Ask about filter changes and the right replacement for your RO system.',
    className: 'service-card--green',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const dispatch = useDispatch<AppDispatch>()
  const enquiry = useSelector((state: RootState) => state.enquiry)

  const updateField = (field: keyof typeof enquiry, value: string) => {
    dispatch(setEnquiryField({ field, value }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = [
      `Hello Shree Durga Enterprise, my name is ${enquiry.name}.`,
      `I need help with: ${enquiry.service}.`,
      enquiry.phone ? `My phone number is ${enquiry.phone}.` : '',
      enquiry.message ? `Details: ${enquiry.message}` : '',
    ]
      .filter(Boolean)
      .join(' ')

    window.open(
      `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
    dispatch(resetEnquiry())
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="topline">
        <div className="container topline__inner">
          <span><MapPin size={14} /> Serving Asansol, West Bengal</span>
          <a href={phoneLink}><Phone size={14} /> Call us: {displayPhone}</a>
        </div>
      </div>

      <header className="site-header">
        <div className="container header__inner">
          <a className="brand" href="#home" aria-label="Shree Durga Enterprise home">
            <span className="brand__mark"><Droplets size={23} strokeWidth={2.2} /></span>
            <span className="brand__text">
              <strong>SHREE DURGA</strong>
              <small>ENTERPRISE · RO SERVICE</small>
            </span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? 'nav nav--open' : 'nav'} aria-label="Main navigation">
            <a href="#services" onClick={closeMenu}>Our services</a>
            <a href="#about" onClick={closeMenu}>Why choose us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="button button--nav" href={phoneLink} onClick={closeMenu}>
              <Phone size={16} /> Call now
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero__grid">
            <div className="hero__copy">
              <div className="eyebrow"><span className="eyebrow__dot" /> YOUR LOCAL RO WATER EXPERTS</div>
              <h1>Better water.<br /><span>Better every day.</span></h1>
              <p className="hero__lead">
                Friendly RO service for homes in Asansol. Get help with water purifiers,
                maintenance and the right solution for your family.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#contact">
                  Get in touch <ArrowRight size={17} />
                </a>
                <a className="button button--outline" href="#services">
                  Explore services <ArrowDown size={16} />
                </a>
              </div>
              <div className="hero__proof">
                <div className="review-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" />)}
                </div>
                <strong>5.0</strong>
                <span>from 34 Google reviews</span>
              </div>
            </div>
            <div className="hero__visual">
              <img
                className="hero__image"
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85"
                alt="Bright, welcoming modern home kitchen"
              />
              <div className="hero__image-shade" />
              <div className="hero-badge">
                <span className="hero-badge__icon"><Droplets size={21} /></span>
                <span><strong>Care for every drop</strong><small>Water purifier support, close to home</small></span>
              </div>
              <div className="hero-stamp"><span>PURE WATER</span><Droplets size={23} /><span>PEACE OF MIND</span></div>
            </div>
          </div>
          <div className="container hero__bottom">
            <span>TRUSTED LOCAL SERVICE</span>
            <span className="hero__bottom-line" />
            <span>ASANSOL · WEST BENGAL</span>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">HOW WE CAN HELP</div>
                <h2>Care for your water,<br /><span>from start to flow.</span></h2>
              </div>
              <p>From choosing a purifier to keeping it running smoothly, we're here to make clean water easier at home.</p>
            </div>
            <div className="service-grid">
              {serviceCards.map(({ number, icon: Icon, title, text, className }) => (
                <article className={`service-card ${className}`} key={title}>
                  <div className="service-card__top"><span>{number}</span><Icon size={24} strokeWidth={1.7} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#contact" aria-label={`Enquire about ${title}`}>
                    Ask us about this <ArrowRight size={16} />
                  </a>
                </article>
              ))}
            </div>
            <p className="service-note">Have a different purifier question? Give us a call and we’ll be happy to help.</p>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="container about__grid">
            <div className="about__visual">
              <div className="about__photo" role="img" aria-label="Sunlit kitchen at home" />
              <div className="about__quote">
                <span className="quote-mark">“</span>
                <p>Good water care starts with a conversation.</p>
                <small>SHREE DURGA ENTERPRISE</small>
              </div>
              <div className="about__roundel"><Droplets size={26} /><span>LOCAL<br />CARE</span></div>
            </div>
            <div className="about__copy">
              <div className="eyebrow">A NEIGHBOURHOOD BUSINESS</div>
              <h2>Here to make clean water <span>feel simple.</span></h2>
              <p className="about__lead">
                Shree Durga Enterprise is a water purification service based in Asansol.
                We believe finding help for your RO purifier should be straightforward,
                personal and close to home.
              </p>
              <ul className="check-list">
                <li><span><Check size={14} /></span> Helpful guidance for your water purifier</li>
                <li><span><Check size={14} /></span> Local service in Asansol</li>
                <li><span><Check size={14} /></span> Easy, direct phone enquiries</li>
              </ul>
              <a className="text-link" href="#contact">Talk to our team <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="review-band">
          <div className="container review-band__inner">
            <span className="review-band__icon"><Star size={25} fill="currentColor" /></span>
            <div><strong>Rated 5.0 on Google</strong><span>34 Google reviews for SD RO Service</span></div>
            <a href={googleListing} target="_blank" rel="noreferrer">
              Read Google reviews <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container contact__grid">
            <div className="contact__copy">
              <div className="eyebrow">LET'S TALK WATER</div>
              <h2>Need a hand with<br /><span>your RO purifier?</span></h2>
              <p>Call us or send a quick enquiry. We’ll help you figure out the next step.</p>
              <a className="contact-call" href={phoneLink}>
                <span className="contact-call__icon"><Phone size={19} /></span>
                <span><small>CALL SHREE DURGA ENTERPRISE</small><strong>{displayPhone}</strong></span>
                <ArrowRight size={18} />
              </a>
              <div className="address-card">
                <MapPin size={19} />
                <div><strong>Visit our location</strong><span>SB Gorai Rd, Master Para, Islampur,<br />Chelidanga, Asansol, West Bengal 713301</span></div>
              </div>
            </div>
            <form className="enquiry-form" onSubmit={handleSubmit}>
              <div className="enquiry-form__heading">
                <span className="form-icon"><Headphones size={20} /></span>
                <div><h3>Send an enquiry</h3><p>We’ll get back to you about your purifier.</p></div>
              </div>
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="e.g. Priya Das"
                value={enquiry.name}
                onChange={(event) => updateField('name', event.target.value)}
                required
              />
              <label htmlFor="phone">Phone number <span>(optional)</span></label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Your contact number"
                value={enquiry.phone}
                onChange={(event) => updateField('phone', event.target.value)}
              />
              <label htmlFor="service">What do you need help with?</label>
              <div className="select-wrap">
                <select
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
                <ChevronDown size={17} />
              </div>
              <label htmlFor="message">A few details <span>(optional)</span></label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Tell us a little about what you need..."
                value={enquiry.message}
                onChange={(event) => updateField('message', event.target.value)}
              />
              <button className="button button--primary form-submit" type="submit">
                Continue to WhatsApp <ArrowRight size={17} />
              </button>
              <p className="form-note">Your message opens in WhatsApp for you to send. We don’t store your details on this website.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__main">
          <a className="brand brand--footer" href="#home">
            <span className="brand__mark"><Droplets size={22} /></span>
            <span className="brand__text"><strong>SHREE DURGA</strong><small>ENTERPRISE · RO SERVICE</small></span>
          </a>
          <p>Water purification service<br />Asansol, West Bengal</p>
          <a className="footer__phone" href={phoneLink}><Phone size={16} /> {displayPhone}</a>
        </div>
        <div className="container footer__bottom">
          <span>© {currentYear} Shree Durga Enterprise. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

export default App
