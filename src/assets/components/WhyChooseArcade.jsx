import {
  Building2,
  GraduationCap,
  HandCoins,
  Lightbulb,
  Medal,
  School,
  Sparkles,
  UsersRound,
} from 'lucide-react'

const REASONS = [
  {
    title: 'Experienced faculty',
    description: 'Learn from a dedicated team focused on your academic and professional growth.',
    Icon: UsersRound,
  },
  {
    title: 'Practical teaching',
    description: 'Build useful skills through an engaging, career-focused learning experience.',
    Icon: Medal,
  },
  {
    title: 'Campus facilities',
    description: 'Learn in a campus environment equipped to support focused study and collaboration.',
    Icon: Building2,
  },
  {
    title: 'A focused environment',
    description: 'Find the structure, guidance, and encouragement to do your best work.',
    Icon: Lightbulb,
  },
  {
    title: 'Merit scholarships',
    description: 'Merit scholarship support, with scholarships worth Rs 6.5 crore as highlighted by the college.',
    Icon: GraduationCap,
  },
  {
    title: 'Education loan guidance',
    description: 'Explore education loan options and available support for financing your studies.',
    Icon: HandCoins,
  },
  {
    title: 'Placement assistance',
    description: 'Get career guidance and support as you prepare to connect with employers.',
    Icon: Sparkles,
  },
  {
    title: 'A trusted choice in Bihar',
    description: 'Join a Patna college committed to helping students build their next chapter.',
    Icon: School,
  },
]

function ReasonCard({ title, description, Icon, index }) {
  return (
    <article className="group relative flex min-h-56 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white via-white to-blue-50/70 p-6 shadow-[0_8px_30px_rgba(15,35,75,0.05)] transition duration-200 hover:-translate-y-1 hover:border-[#fca311]/70 hover:shadow-[0_18px_42px_rgba(15,35,75,0.12)] sm:p-7">
      <div className="mb-6 flex items-center justify-between">
        <span className="grid size-12 place-items-center rounded-xl bg-[#0d47a1]/[0.08] text-[#0d47a1] transition-colors group-hover:bg-[#fca311]/20">
          <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <span className="text-3xl font-black leading-none tracking-[-0.06em] text-[#0d47a1]/25 transition-colors group-hover:text-[#0d47a1] sm:text-6xl">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="text-lg font-extrabold tracking-tight text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <span className="mt-auto block w-10 pt-5 transition-all duration-200 group-hover:w-16" aria-hidden="true">
        <span className="block h-1 rounded-full bg-[#fca311]" />
      </span>
    </article>
  )
}

export default function WhyChooseArcade() {
  return (
    <section
      aria-labelledby="why-choose-arcade-title"
      className="relative overflow-hidden bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-24 -top-32 size-80 rounded-full bg-[#fca311]/[0.08] blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0d47a1]">
            Your next step starts here
          </p>
          <h2
            id="why-choose-arcade-title"
            className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
          >
            Why choose <span className="text-[#0d47a1]">Arcade?</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            More than a degree: a supportive place to learn, grow, and prepare for what comes next.
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {REASONS.map((reason, index) => (
            <ReasonCard key={reason.title} {...reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
