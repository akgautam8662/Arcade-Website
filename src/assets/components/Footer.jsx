import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import collegeLogo from '../images/ARCADE-BUSINESS-COLLEGE-logowhite.png'

function FooterLink({ href, ...props }) {
  if (href.startsWith('/')) return <Link to={href} {...props} />

  const external = href.startsWith('http')
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      {...props}
    />
  )
}

const linkGroups = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '/#home' },
      { label: 'About Us', href: '/about' },
      { label: "Director's Message", href: '/about-us/director-s-message' },
      { label: 'Campus Life', href: '/life-at-arcade' },
      { label: 'Placements', href: '/placement' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Academics',
    links: [
      { label: 'All Courses', href: 'https://abcollege.in/courses-intake/' },
      { label: 'BCA', href: '/courses/bca' },
      { label: 'BBA', href: '/courses/bba' },
      { label: 'Admissions', href: '/academic-admission/admission-process' },
      { label: 'Admission Process', href: '/academic-admission/admission-process' },
      { label: 'Fee Structure', href: '/academic-admission/fee-structure' },
    ],
  },
  {
    title: 'Student Resources',
    links: [
      { label: 'Previous Year Questions', href: '/academic-admission/previous-year-question-papers' },
      { label: 'Syllabus', href: '/academic-admission/syllabus' },
      { label: 'Academic Calendar', href: 'https://abcollege.in/examination-academic-calendar/' },
      { label: 'Notices & Updates', href: '/notice' },
      { label: 'Student Grievance', href: 'https://abcollege.in/student-grievance-redressal-cell/' },
      { label: 'Anti-Ragging', href: 'https://abcollege.in/anti-ragging/' },
    ],
  },
]

const socialLinks = [
  { label: 'Facebook', Icon: FaFacebookF, href: 'https://www.facebook.com/arcadebusinesscollegesm' },
  { label: 'Instagram', Icon: FaInstagram, href: 'https://www.instagram.com/arcade_business_college_sm/' },
  { label: 'Twitter', Icon: FaTwitter, href: 'https://x.com/Arcadecollegesm' },
  { label: 'YouTube', Icon: FaYoutube, href: 'https://www.youtube.com/@ARCADEBUSINESSCOLLEGE-SM' },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0b3a9e] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-5 lg:px-10">
        <div>
          <Link to="/#home" aria-label="Arcade Business College home">
            <img
              src={collegeLogo}
              alt="Arcade Business College"
              className="h-auto w-full max-w-full object-contain"
            />
          </Link>
          <div className="mt-6 flex items-center gap-3" aria-label="Social media">
            {socialLinks.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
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
                  <FooterLink
                    href={href}
                    className="text-sm text-slate-300 transition hover:text-brand-accent"
                  >
                    {label}
                  </FooterLink>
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
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Arcade+Business+College+Saguna+More+Patna"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-brand-accent"
              >
                Khagaul Road Near Saguna More, Patna
              </a>
            </p>
            <a className="flex items-center gap-3 transition hover:text-brand-accent" href="mailto:abcollege.sagunamore@gmail.com">
              <Mail size={17} className="shrink-0 text-brand-accent" aria-hidden="true" />
              <span>abcollege.sagunamore@gmail.com</span>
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
