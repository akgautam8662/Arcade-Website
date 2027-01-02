import { Link } from "react-router-dom";
import darkLogo from '../images/ARCADE-BUSINESS-COLLEGE-logo.png'
const PPULogo = "https://abcollege.in/wp-content/uploads/2026/12/Patliputra_University.svg.webp"
const AICTELogo = "https://abcollege.in/wp-content/uploads/2026/12/AICTE.png"
const bsccLogo = "https://abcollege.in/wp-content/uploads/2026/12/bscc-logo.webp"

export default function CollegeInfoBar() {
  return (
    <section className="flex h-[56px] items-center justify-center gap-4 border-b border-slate-200 bg-white px-4 lg:h-[76px] lg:justify-between lg:px-5 xl:px-8" aria-label="College affiliations">
      <Link to="/" aria-label="Arcade Business College home" className="shrink-0">
        <img src={darkLogo} alt="Arcade Business College" className="h-auto max-h-[46px] w-[min(84vw,28rem)] object-contain lg:max-h-[52px] lg:w-[clamp(20rem,33vw,40rem)] lg:pr-5" />
      </Link>

      <div className="hidden h-22px flex-[1.9] items-center justify-evenly lg:flex">
        <div className="flex h-full min-w-0 items-center gap-2 border-l border-slate-200 px-3">
          <img src={PPULogo} alt="Patliputra University" className="h-[46px] w-[46px] shrink-0 object-contain" />
          <div className="min-w-0">
            <p className="text-[10px] leading-tight font-bold uppercase tracking-[0.18em] text-amber-700">University Affiliation</p>
            <p className="whitespace-nowrap text-[clamp(1rem,1.35vw,1.35rem)] leading-tight font-bold text-brand-primary">Patliputra University</p>
            <p className="text-sm leading-tight font-medium text-slate-500">Patna, Bihar</p>
          </div>
        </div>

        <div className="flex h-22px min-w-0 items-center gap-2 border-l border-slate-200 px-3">
          <div className="grid size-[46px] shrink-0 place-items-center text-center">
            <img src={AICTELogo} alt="AICTE" className="h-[44px] w-[44px] object-contain" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] leading-tight font-bold uppercase tracking-[0.18em] text-amber-700">Approval</p>
            <p className="whitespace-nowrap text-[clamp(1.1rem,1.5vw,1.4rem)] leading-tight font-black text-brand-primary">AICTE</p>
            <p className="text-sm leading-tight font-medium text-slate-500">New Delhi, India</p>
          </div>
        </div>

        <div className="flex h-22px min-w-0 items-center justify-center border-l border-slate-200 px-3">
          <img src={bsccLogo} alt="Bihar Student Credit Card Scheme" className="h-auto max-h-[50px] w-[clamp(110px,10vw,160px)] object-contain" />
        </div>
      </div>
    </section>
  )
}
