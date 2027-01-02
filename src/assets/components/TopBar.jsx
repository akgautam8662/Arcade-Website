import { Mail, MapPin, Phone } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa'

const socials = [
  { label: 'Facebook', Icon: FaFacebookF },
  { label: 'Twitter', Icon: FaTwitter },
  { label: 'LinkedIn', Icon: FaLinkedinIn },
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'YouTube', Icon: FaYoutube },
]

export default function TopBar() {
  return (
    <div className="hidden min-h-10 items-center justify-between gap-4 bg-brand-primary px-6 text-nav font-semibold text-white lg:flex xl:px-10">
      <div className="flex items-center gap-6">
        <a className="flex items-center gap-1.5 hover:text-brand-accent" href="mailto:info@abcollege.in"><Mail size={12} />Info@abcollege.in</a>
        <span className="flex items-center gap-1.5"><MapPin size={12} />Khagaul Road Near Saguna More, Patna</span>
        <a className="flex items-center gap-1.5" href="tel:9431629500"><Phone size={12} />9431629500</a>
      </div>
      <div className="flex items-center gap-2.5">
        <span>Apply Now for Admission</span>
        <a href="#apply" className="rounded-full bg-brand-accent px-3 py-1 text-micro text-brand-primary">APPLY NOW</a>
        <div className="ml-1 flex items-center gap-2">
          {socials.map(({ label, Icon }) => (
            <a key={label} href="#social" aria-label={label} className="grid size-6 place-items-center rounded-full bg-red-600 hover:bg-brand-accent hover:text-brand-primary">
              <Icon size={13} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
