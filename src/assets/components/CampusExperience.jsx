import { useState } from 'react'
import {
  ArrowUpRight,
  Building2,
  Dumbbell,
  Palette,
  Sparkles,
  UsersRound,
} from 'lucide-react'

const EXPERIENCES = [
  {
    title: 'Art & culture',
    description: 'Make space for creativity, expression, and the moments that bring campus together.',
    shortDescription: 'Creativity, expression, and campus events.',
    Icon: Palette,
    tone: 'from-[#102b55] via-[#183d70] to-[#a53d52]',
    accent: 'bg-[#fca311]',
  },
  {
    title: 'Sports & fitness',
    description: 'Bring energy to your college life with opportunities to stay active and take on a challenge.',
    shortDescription: 'Stay active, take on a challenge, and play.',
    Icon: Dumbbell,
    tone: 'from-[#0c665f] via-[#13877b] to-[#d6a64b]',
    accent: 'bg-[#c6f36b]',
  },
  {
    title: 'Campus facilities',
    description: 'Get to know the spaces and resources that make up your day-to-day campus experience.',
    shortDescription: 'Spaces and resources for everyday campus life.',
    Icon: Building2,
    tone: 'from-[#172d58] via-[#315998] to-[#78b8cf]',
    accent: 'bg-[#fca311]',
  },
  {
    title: 'Student community',
    description: 'Meet people, share ideas, and find ways to take part in the student community.',
    shortDescription: 'Meet people, share ideas, and get involved.',
    Icon: UsersRound,
    tone: 'from-[#842d53] via-[#bd4e63] to-[#f0a04a]',
    accent: 'bg-[#ffe18a]',
  },
]

function ExperienceCard({ experience, isActive, onSelect, index }) {
  const { title, shortDescription, Icon, tone, accent } = experience

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      className={`group relative flex min-h-52 w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${tone} p-6 text-left text-white shadow-[0_14px_38px_rgba(15,35,75,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(15,35,75,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d47a1] sm:min-h-60 sm:p-7 ${isActive ? 'ring-2 ring-[#fca311] ring-offset-2' : ''}`}
    >
      <span className="pointer-events-none absolute -right-10 -top-12 size-48 rounded-full border border-white/15 transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-16 -right-8 size-52 rounded-full border border-white/10" aria-hidden="true" />
      <span className="relative flex w-full items-center justify-between">
        <span className={`grid size-12 place-items-center rounded-2xl ${accent} text-slate-950 shadow-lg`}>
          <Icon size={23} strokeWidth={1.9} aria-hidden="true" />
        </span>
        <span className="text-sm font-extrabold tracking-[0.16em] text-white/55">
          {String(index + 1).padStart(2, '0')}
        </span>
      </span>
      <span className="relative mt-8 block">
        <span className="block text-xl font-extrabold tracking-tight sm:text-2xl">{title}</span>
        <span className="mt-2 block max-w-xs text-sm leading-6 text-white/80">{shortDescription}</span>
      </span>
      <span className="absolute bottom-6 right-6 grid size-10 translate-y-2 place-items-center rounded-full bg-white/15 opacity-0 backdrop-blur transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:bottom-7 sm:right-7">
        <ArrowUpRight size={19} aria-hidden="true" />
      </span>
    </button>
  )
}

export default function CampusExperience() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeExperience = EXPERIENCES[activeIndex]
  const ActiveIcon = activeExperience.Icon

  return (
    <section
      id="campus-life"
      aria-labelledby="campus-experience-title"
      className="relative overflow-hidden bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-36 top-20 size-80 rounded-full bg-[#0d47a1]/[0.05] blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <header className="mb-10 max-w-3xl sm:mb-14">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0d47a1]">
            Campus life
          </p>
          <h2
            id="campus-experience-title"
            className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
          >
            A campus experience{' '}
            <span className="font-medium italic text-[#0d47a1]">like no other</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Discover ways to explore your interests, meet your community, and make the most of college life.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[minmax(260px,0.78fr)_minmax(0,1.8fr)] lg:gap-12">
          <div className="flex flex-col">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {EXPERIENCES.map(({ title, Icon }, index) => {
                const isActive = index === activeIndex

                return (
                  <button
                    key={title}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`flex min-h-16 items-center gap-4 rounded-2xl px-4 py-3 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d47a1] ${
                      isActive
                        ? 'bg-[#0d47a1] text-white shadow-lg shadow-[#0d47a1]/15'
                        : 'text-slate-600 hover:bg-white hover:text-[#0d47a1] hover:shadow-sm'
                    }`}
                  >
                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${
                      isActive ? 'bg-white/10 text-[#fca311]' : 'bg-white text-[#0d47a1] shadow-sm'
                    }`}>
                      <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span className="font-bold">{title}</span>
                    {isActive && <ArrowUpRight className="ml-auto" size={18} aria-hidden="true" />}
                  </button>
                )
              })}
            </div>

            <div className="mt-5 flex-1 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_36px_rgba(15,35,75,0.05)] sm:p-7">
              <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-[#fca311]/15 text-[#0d47a1]">
                <ActiveIcon size={23} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0d47a1]">
                Find your thing
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
                {activeExperience.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {activeExperience.description}
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs font-bold text-slate-500">
                <Sparkles size={15} className="text-[#fca311]" aria-hidden="true" />
                Make college life your own
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {EXPERIENCES.map((experience, index) => (
              <ExperienceCard
                key={experience.title}
                experience={experience}
                index={index}
                isActive={index === activeIndex}
                onSelect={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
