const HIGHLIGHTS = [
  {
    label: 'ACADEMIC EXCELLENCE',
    title: '14+ years',
    description: '14+ Years of Academic Excellence | AICTE Approved',
  },
  {
    label: 'AFFILIATION',
    title: 'Patliputra University',
    description: 'Affiliated to Patliputra University',
  },
  {
    label: 'RECOGNITION',
    title: 'AICTE',
    description: 'Recognised by AICTE',
  },
  {
    label: 'PROGRAMS IN PATNA',
    title: 'BCA & BBA',
    description: 'Build your future with undergraduate programs in Patna',
  },
]

function CollegeHighlightCard({ label, title, description }) {
  return (
    <article className="px-3 py-8 text-center sm:px-4 lg:px-3 2xl:px-5">
      <p className="mb-6 whitespace-nowrap text-[clamp(1.25rem,2.1vw,1.75rem)] font-extrabold leading-tight tracking-tight text-[#0d47a1] xl:text-[clamp(1.25rem,1.65vw,1.75rem)]">
        {title}
      </p>
      <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">
        {label}
      </h3>
      <span className="mx-auto my-3 block h-0.5 w-10 bg-[#fca311]" aria-hidden="true" />
      <p className="text-sm leading-relaxed text-slate-700">{description}</p>
    </article>
  )
}

export default function CollegeHighlights() {
  return (
    <section
      aria-labelledby="college-highlights-title"
      className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 text-center sm:mb-10">
          <h2
            id="college-highlights-title"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Choose Excellence at <span className="text-[#0d47a1]">Arcade</span>
          </h2>
          <p className="mt-3 text-lg font-semibold text-slate-700 sm:text-xl">
            Career-focused education in Patna
          </p>
        </header>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-4 xl:gap-8">
          {HIGHLIGHTS.map((highlight) => (
            <CollegeHighlightCard key={highlight.label} {...highlight} />
          ))}
        </div>
      </div>
    </section>
  )
}
