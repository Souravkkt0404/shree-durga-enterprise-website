export const internationalNumber = '918293364040'
export const displayPhone = '082933 64040'
export const phoneLink = `tel:+${internationalNumber}`

export const whatsappEnquiryLink = (message: string) =>
  `https://wa.me/${internationalNumber}?text=${encodeURIComponent(`Hello Shree Durga Enterprise, ${message}`)}`

export const businessAddress =
  'SD RO SERVICE, SB Gorai Rd, Master Para, Islampur, Chelidanga, Asansol, West Bengal 713301'
export const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessAddress)}`
