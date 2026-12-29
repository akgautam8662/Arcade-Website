import { Mail, MapPin, Phone } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa'
import collegeLogo from '../images/ARCADE-BUSINESS-COLLEGE-logowhite.png'

const linkGroups = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About Us', href: '#about-us' },
      { label: "Director's Message", href: '#directors-message' },
      { label: 'Campus Life', href: '#campus-life' },
      { label: 'Placements', href: '#placements' },
      { label: 'Contact Us', href: '#contact' },
    ],
  },
  {
    title: 'Academics',
    links: [
      { label: 'All Courses', href: '#courses' },
      { label: 'BCA', href: '#bca' },
      { label: 'BBA', href: '#bba' },
      { label: 'Admissions', href: '#apply' },
      { label: 'Admission Process', href: '#admission-process' },
      { label: 'Fee Structure', href: '#fee-structure' },
    ],
  },
  {
    title: 'Student Resources',
    links: [
      { label: 'Previous Year Questions', href: '#previous-year-question-papers' },
      { label: 'Syllabus', href: '#syllabus' },
      { label: 'Academic Calendar', href: '#academic-calendar' },
      { label: 'Notices & Updates', href: '#notice' },
      { label: 'Student Grievance', href: '#student-grievance' },
      { label: 'Anti-Ragging', href: '#anti-ragging' },
    ],
  },
]

const socialLinks = [
  { label: 'Facebook', Icon: FaFacebookF },
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'LinkedIn', Icon: FaLinkedinIn },
  { label: 'Twitter', Icon: FaTwitter },
  { label: 'YouTube', Icon: FaYoutube },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0b3a9e] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-5 lg:px-10">
        <div>
          <a href="#home" aria-label="Arcade Business College home">
            <img
              src={collegeLogo}
              alt="Arcade Business College"
              className="h-auto w-full max-w-full object-contain"
            />
          </a>
          <div className="mt-6 flex items-center gap-3" aria-label="Social media">
            {socialLinks.map(({ label, Icon }) => (
              <a
                key={label}
                href="#social"
                aria-label={label}
                className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-accent hover:text-brand-primary"
              >
                <Icon size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {linkGroups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="mb-5 text-base font-bold">{title}</h2>
            <ul className="space-y-3">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-slate-300 transition hover:text-brand-accent"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-5 text-base font-bold">Get in Touch</h2>
          <address className="space-y-4 text-sm not-italic text-slate-300">
            <p className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-brand-accent" aria-hidden="true" />
              <span>Khagaul Road Near Saguna More, Patna</span>
            </p>
            <a className="flex items-center gap-3 transition hover:text-brand-accent" href="mailto:info@abcollege.in">
              <Mail size={17} className="shrink-0 text-brand-accent" aria-hidden="true" />
              <span>info@abcollege.in</span>
            </a>
            <a className="flex items-center gap-3 transition hover:text-brand-accent" href="tel:9431629500">
              <Phone size={17} className="shrink-0 text-brand-accent" aria-hidden="true" />
              <span>9431629500</span>
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-sm text-white">
        © {new Date().getFullYear()} Arcade Business College. All rights reserved.
      </div>
    </footer>
  )
}
